import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Mic, Tag } from 'lucide-react';
import { supabase } from '../../../supabaseClient';
import { analyzeEntry } from '../models/journalEntryAnalysis';
import { updateEntryRow } from '../models/journalEntryUpdate';
import { ACTIVITY_OPTIONS } from '../../../lib/models/moodMeta';
import { useSpeechToText } from '../../../lib/hooks/useSpeechToText';
import { cn } from '../../../lib/utils';
import { Button } from '../../../components/ui/button';
import Toast from '../../../components/shared/Toast';
import { assignPlanetsForEntry } from '../../galaxy/models/galaxyPlanetState';
import { planetNotificationMessage } from '../../galaxy/models/galaxyNotify';

/** Gentle nudges for the empty page — one per day of the year, so it doesn't flicker between renders. */
const PROMPTS = [
  'What is on your mind tonight?',
  'What stayed with you today?',
  'Write the thing you keep not saying.',
  'What felt heavier than it should have?',
  'What was a small good moment today?',
  'What would you tell a friend who had your day?',
  'What are you carrying into tomorrow?',
];
const todaysPrompt = () => {
  const now = new Date();
  const dayOfYear = Math.floor((now - new Date(now.getFullYear(), 0, 0)) / 86400000);
  return PROMPTS[dayOfYear % PROMPTS.length];
};

const draftKey = (userId) => `emote.journalDraft.${userId}`;
function readDraft(userId) {
  try {
    const raw = userId ? window.localStorage.getItem(draftKey(userId)) : null;
    const parsed = raw ? JSON.parse(raw) : null;
    return {
      title: typeof parsed?.title === 'string' ? parsed.title : '',
      content: typeof parsed?.content === 'string' ? parsed.content : '',
      activities: Array.isArray(parsed?.activities) ? parsed.activities : [],
    };
  } catch {
    return { title: '', content: '', activities: [] };
  }
}
function writeDraft(userId, draft) {
  try {
    if (!userId) return;
    if (!draft.title.trim() && !draft.content.trim()) window.localStorage.removeItem(draftKey(userId));
    else window.localStorage.setItem(draftKey(userId), JSON.stringify(draft));
  } catch {
    /* storage full or blocked — the draft is a convenience, never block writing on it */
  }
}

const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || '');

const JournalView = ({ user, profile }) => {
  // Restored once, up front, so a draft appears on first paint instead of popping in after an effect.
  const [initialDraft] = useState(() => readDraft(user?.id));
  const [title, setTitle] = useState(initialDraft.title);
  const [content, setContent] = useState(initialDraft.content);
  const [isSaving, setIsSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const [selectedActivities, setSelectedActivities] = useState(initialDraft.activities);
  const [tagsOpen, setTagsOpen] = useState(false);
  const [draftSaved, setDraftSaved] = useState(Boolean(initialDraft.content || initialDraft.title));
  const [toastMessage, setToastMessage] = useState(null);
  const titleRef = useRef(null);
  const textareaRef = useRef(null);
  const savedTimeoutRef = useRef(null);

  useEffect(() => () => clearTimeout(savedTimeoutRef.current), []);

  // Keep the draft safe as you type (debounced), so switching tabs or a refresh never loses it.
  useEffect(() => {
    if (!title && !content && !selectedActivities.length) {
      writeDraft(user?.id, { title: '', content: '', activities: [] });
      setDraftSaved(false);
      return undefined;
    }
    setDraftSaved(false);
    const t = setTimeout(() => {
      writeDraft(user?.id, { title, content, activities: selectedActivities });
      setDraftSaved(true);
    }, 500);
    return () => clearTimeout(t);
  }, [title, content, selectedActivities, user?.id]);

  // The page grows with the entry instead of scrolling inside a box.
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [content]);

  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  const { isSupported: sttSupported, isListening, toggle: toggleListening } = useSpeechToText({
    onResult: (phrase) => {
      if (!phrase) return;
      setContent((prev) => (prev && !/\s$/.test(prev) ? `${prev} ${phrase}` : `${prev}${phrase}`));
    },
  });

  const handleToggleActivity = (activity) => {
    setSelectedActivities((prev) =>
      prev.includes(activity) ? prev.filter((a) => a !== activity) : [...prev, activity],
    );
  };

  const handleSaveEntry = async () => {
    if (!content.trim() || !supabase || !user?.id || isSaving) return;
    if (isListening) toggleListening();
    setIsSaving(true);

    const activityLabels = {};
    selectedActivities.forEach((key) => {
      const opt = ACTIVITY_OPTIONS.find((o) => o.key === key);
      if (opt) activityLabels[key] = opt.label;
    });

    const savedContent = content;
    const savedTitle = title.trim() || savedContent.trim().split('\n')[0].slice(0, 80);

    // Save immediately so the app never blocks on the AI call; the entry is
    // updated in place (and picked up by Dashboard's realtime subscription)
    // once analysis finishes.
    const { data, error } = await supabase
      .from('journal_entries')
      .insert({
        user_id: user.id,
        title: savedTitle,
        content: savedContent,
        sentiment_score: null,
        emotions: [],
        themes: [],
        activities: selectedActivities,
        activity_labels: activityLabels,
        mood: 'neutral',
      })
      .select()
      .single();

    if (error) {
      console.error('Save entry error:', error);
      setIsSaving(false);
      return;
    }

    writeDraft(user.id, { title: '', content: '', activities: [] });
    setTitle('');
    setContent('');
    setSelectedActivities([]);
    setTagsOpen(false);
    setIsSaving(false);
    titleRef.current?.focus();

    setJustSaved(true);
    clearTimeout(savedTimeoutRef.current);
    savedTimeoutRef.current = setTimeout(() => setJustSaved(false), 2000);

    analyzeEntry(savedContent).then((analysis) => {
      if (analysis.failed) return;
      updateEntryRow(supabase, data.id, {
        sentiment_score: analysis.sentimentScore,
        emotions: analysis.emotions,
        ...(analysis.themesFailed ? {} : { themes: analysis.themes }),
        mood: analysis.mood,
        ...(analysis.analysis ? { analysis: analysis.analysis } : {}),
      })
        .then(({ error: updateError }) => {
          if (updateError) console.error('Analysis update error:', updateError);
        });

      if (analysis.planetScores) {
        assignPlanetsForEntry(supabase, user.id, data.id, analysis.planetScores, analysis.sentimentScore)
          .then((result) => {
            const message = planetNotificationMessage(result, profile?.planetNotificationsEnabled ?? true);
            if (message) setToastMessage(message);
          })
          .catch((e) => console.error('Planet assignment error:', e));
      }
    });
  };

  const handleSaveShortcut = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSaveEntry();
    }
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      textareaRef.current?.focus();
      return;
    }
    handleSaveShortcut(e);
  };

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col">
      <input
        ref={titleRef}
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleTitleKeyDown}
        placeholder="Title (optional)"
        autoFocus
        aria-label="Entry title"
        className="w-full border-none bg-transparent pb-3 font-display text-emote-display-lg font-normal leading-tight tracking-tight text-foreground placeholder:text-muted-foreground/35 focus:outline-none"
      />
      <textarea
        ref={textareaRef}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onKeyDown={handleSaveShortcut}
        placeholder={todaysPrompt()}
        aria-label="Entry"
        rows={1}
        className="min-h-[46vh] w-full resize-none overflow-hidden border-none bg-transparent font-serif text-emote-card-title leading-9 text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
      />

      <div className="sticky bottom-4 z-10 mt-8 border border-border bg-card/95 shadow-emote backdrop-blur-md lg:bottom-6">
        <AnimatePresence initial={false}>
          {tagsOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 border-b border-border p-4">
                {ACTIVITY_OPTIONS.map((activity) => {
                  const isSelected = selectedActivities.includes(activity.key);
                  return (
                    <button
                      type="button"
                      key={activity.key}
                      onClick={() => handleToggleActivity(activity.key)}
                      aria-pressed={isSelected}
                      className={cn(
                        'rounded-none border px-3 py-1.5 text-emote-muted font-medium transition',
                        isSelected
                          ? 'border-emote-accent-bright/60 bg-emote-accent/20 text-emote-ink'
                          : 'border-border bg-transparent text-secondary-foreground hover:border-emote-border-strong',
                      )}
                    >
                      {activity.label}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
          <div className="flex min-w-0 items-center gap-4">
            <button
              type="button"
              onClick={() => setTagsOpen((v) => !v)}
              aria-expanded={tagsOpen}
              className={cn(
                'flex items-center gap-1.5 text-emote-muted font-medium transition hover:text-foreground',
                tagsOpen || selectedActivities.length ? 'text-emote-ink' : 'text-muted-foreground',
              )}
            >
              <Tag className="h-4 w-4" />
              {selectedActivities.length
                ? `${selectedActivities.length} tag${selectedActivities.length > 1 ? 's' : ''}`
                : 'Tags'}
            </button>
            {sttSupported ? (
              <button
                type="button"
                onClick={toggleListening}
                aria-pressed={isListening}
                title={isListening ? 'Stop dictating' : 'Speak your entry'}
                className={cn(
                  'flex items-center gap-1.5 text-emote-muted font-medium transition',
                  isListening ? 'text-emote-rose' : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {isListening ? (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emote-rose opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emote-rose" />
                  </span>
                ) : (
                  <Mic className="h-4 w-4" />
                )}
                {isListening ? 'Listening… stop' : 'Speak'}
              </button>
            ) : null}
            <span className="hidden items-center gap-3 text-emote-caption text-emote-ink-faint sm:flex" aria-live="polite">
              <span>
                {wordCount} {wordCount === 1 ? 'word' : 'words'}
              </span>
              {draftSaved ? <span>Draft saved</span> : null}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-emote-caption text-emote-ink-faint md:inline">{IS_MAC ? '⌘' : 'Ctrl'} + Enter</span>
            <Button
              type="button"
              variant={justSaved ? 'outline' : 'gradient'}
              onClick={handleSaveEntry}
              disabled={isSaving || (!content.trim() && !justSaved) || !supabase}
              className="min-w-[128px] overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {justSaved ? (
                  <motion.span
                    key="saved"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="flex items-center justify-center gap-1.5"
                  >
                    <Check className="h-4 w-4" /> Saved
                  </motion.span>
                ) : (
                  <motion.span
                    key="save"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    {isSaving ? 'Saving…' : 'Save entry'}
                  </motion.span>
                )}
              </AnimatePresence>
            </Button>
          </div>
        </div>
      </div>
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
};

export default JournalView;
