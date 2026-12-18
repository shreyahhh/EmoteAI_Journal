'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Composer({ onSubmit, sending, error }) {
  const [text, setText] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    await onSubmit(trimmed);
    setText('');
  }

  return (
    <form onSubmit={handleSubmit} className="relative z-10 mx-auto mb-6 w-full max-w-lg px-4">
      {error && <p className="mb-2 text-center text-emote-muted text-rose">{error}</p>}

      <div className="flex items-end gap-2 border-b border-line-strong pb-1 focus-within:border-violet">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSubmit(e);
            }
          }}
          disabled={sending}
          rows={1}
          maxLength={2000}
          placeholder="how are you, right now?"
          className="font-serif min-h-[2.25rem] max-h-32 flex-1 resize-none rounded-none border-none bg-transparent px-0 py-1.5 text-emote-body text-ink placeholder:text-ink-faint focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={sending || !text.trim()}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border border-line-strong bg-violet text-violet-ink transition disabled:opacity-30"
          aria-label="Send"
        >
          {sending ? <span className="h-2 w-2 rounded-full bg-ink animate-breathe" /> : <ArrowRight className="h-4 w-4" />}
        </button>
      </div>
      <p className="mt-2 text-center text-emote-caption uppercase tracking-wider text-ink-faint">
        {sending ? 'reading the light in that…' : 'enter to send · shift+enter for a new line'}
      </p>
    </form>
  );
}
