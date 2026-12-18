'use client';

/** Matches Emote's own BottomSheet (frontend-new/src/components/ui/sheet.jsx): 28px top
 * corners and a drag handle are the one explicit rounded-corner exception to the app's
 * rounded-none rule — everything else inside stays sharp. */
export default function BottomSheet({ onClose, children, className = '' }) {
  return (
    <div className="fixed inset-0 z-20 flex items-end justify-center bg-black/60" onClick={onClose}>
      <div
        className={`flex max-h-[85vh] w-full max-w-md flex-col rounded-t-[28px] border-t border-line bg-band ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 justify-center pb-2 pt-2.5">
          <span className="h-1 w-9 rounded-full bg-line-strong" aria-hidden />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          {children}
        </div>
      </div>
    </div>
  );
}
