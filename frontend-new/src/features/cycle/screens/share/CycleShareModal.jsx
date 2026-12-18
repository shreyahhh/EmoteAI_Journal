import React, { useState } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { Button } from '../../../../components/ui/button';
import { Input } from '../../../../components/ui/input';

const counterpartLabel = (share) => share.counterpartDisplayName || share.counterpartEmail || 'Someone';

const ShareRow = ({ share, children }) => (
  <div className="flex items-center justify-between gap-3 border-b border-cycle-line py-3 last:border-0">
    <div className="min-w-0">
      <p className="truncate text-emote-muted font-medium text-cycle-text">{counterpartLabel(share)}</p>
      {share.counterpartDisplayName ? <p className="truncate text-emote-caption text-cycle-faint">{share.counterpartEmail}</p> : null}
    </div>
    <div className="flex shrink-0 items-center gap-2">{children}</div>
  </div>
);

/**
 * Manage cycle sharing (section not in the original Cycle PRD — added per
 * direct request): invite anyone on Emote, by email, to view this cycle
 * read-only; respond to invites addressed to you; and jump into viewing a
 * cycle someone has shared with you. Actually switching the viewed cycle
 * happens via `onView` (CycleApp owns that state) so this modal can close
 * right after.
 */
const CycleShareModal = ({ open, onOpenChange, shares, onView }) => {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'error' | 'success', text }
  const [busyId, setBusyId] = useState(null);

  const { sharesIOwn, pendingInvitesForMe, acceptedSharesWithMe, shareWith, acceptShare, removeShare } = shares;

  const handleShare = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    const { error } = await shareWith(email);
    setSubmitting(false);
    if (error) setFeedback({ type: 'error', text: error });
    else {
      setFeedback({ type: 'success', text: `Invite sent to ${email.trim()}.` });
      setEmail('');
    }
  };

  const withBusy = (id, fn) => async () => {
    setBusyId(id);
    await fn(id);
    setBusyId(null);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 w-[min(560px,94vw)] -translate-x-1/2 -translate-y-1/2">
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="cycle-root max-h-[85vh] overflow-y-auto rounded-none border border-cycle-line bg-cycle-bg p-6 text-cycle-text shadow-xl focus:outline-none sm:p-7"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-display text-emote-section text-cycle-text">Share your cycle</h2>
                <p className="mt-1 max-w-sm text-emote-muted text-cycle-faint">
                  Anyone on Emote can see it read-only — a doctor, a partner, anyone you choose. They can never change anything.
                </p>
              </div>
              <DialogPrimitive.Close asChild>
                <button type="button" aria-label="Close" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-cycle-line text-cycle-text-2 hover:bg-cycle-surface-2">
                  <X className="h-4 w-4" />
                </button>
              </DialogPrimitive.Close>
            </div>

            <form onSubmit={handleShare} className="mt-5 flex gap-2">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="their.email@example.com"
                className="rounded-none border-cycle-line bg-cycle-surface-2 text-cycle-text placeholder:text-cycle-faint"
              />
              <Button type="submit" disabled={submitting || !email.trim()} className="min-h-11 shrink-0 rounded-none bg-cycle-accent text-cycle-accent-ink hover:brightness-110">
                {submitting ? 'Sharing…' : 'Share'}
              </Button>
            </form>
            {feedback ? (
              <p className={`mt-2 text-emote-muted ${feedback.type === 'error' ? 'text-destructive' : 'text-cycle-text-2'}`}>{feedback.text}</p>
            ) : null}

            {pendingInvitesForMe.length > 0 ? (
              <div className="mt-6">
                <p className="text-emote-caption font-semibold uppercase tracking-wider text-cycle-faint">Invites waiting for you</p>
                <div className="mt-2 rounded-none border border-cycle-line bg-cycle-surface-2 px-4">
                  {pendingInvitesForMe.map((s) => (
                    <ShareRow key={s.id} share={s}>
                      <Button
                        type="button"
                        size="sm"
                        disabled={busyId === s.id}
                        onClick={withBusy(s.id, acceptShare)}
                        className="min-h-9 rounded-none bg-cycle-accent text-cycle-accent-ink"
                      >
                        Accept
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={busyId === s.id}
                        onClick={withBusy(s.id, removeShare)}
                        className="min-h-9 rounded-none border-cycle-line text-cycle-text-2"
                      >
                        Decline
                      </Button>
                    </ShareRow>
                  ))}
                </div>
              </div>
            ) : null}

            {acceptedSharesWithMe.length > 0 ? (
              <div className="mt-6">
                <p className="text-emote-caption font-semibold uppercase tracking-wider text-cycle-faint">Shared with you</p>
                <div className="mt-2 rounded-none border border-cycle-line bg-cycle-surface-2 px-4">
                  {acceptedSharesWithMe.map((s) => (
                    <ShareRow key={s.id} share={s}>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => onView(s)}
                        className="min-h-9 rounded-none bg-cycle-accent text-cycle-accent-ink"
                      >
                        View
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={busyId === s.id}
                        onClick={withBusy(s.id, removeShare)}
                        className="min-h-9 rounded-none border-cycle-line text-cycle-text-2"
                      >
                        Leave
                      </Button>
                    </ShareRow>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="mt-6">
              <p className="text-emote-caption font-semibold uppercase tracking-wider text-cycle-faint">People you&rsquo;ve shared with</p>
              {sharesIOwn.length === 0 ? (
                <p className="mt-2 text-emote-muted text-cycle-faint">You haven&rsquo;t shared your cycle with anyone yet.</p>
              ) : (
                <div className="mt-2 rounded-none border border-cycle-line bg-cycle-surface-2 px-4">
                  {sharesIOwn.map((s) => (
                    <ShareRow key={s.id} share={s}>
                      <span className="flex items-center gap-1 text-emote-caption font-semibold uppercase tracking-wider text-cycle-faint">
                        {s.status === 'accepted' ? <Check className="h-3 w-3 text-cycle-follicular" /> : null}
                        {s.status === 'accepted' ? 'Accepted' : 'Pending'}
                      </span>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={busyId === s.id}
                        onClick={withBusy(s.id, removeShare)}
                        className="min-h-9 rounded-none border-cycle-line text-cycle-text-2"
                      >
                        Revoke
                      </Button>
                    </ShareRow>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

export default CycleShareModal;
