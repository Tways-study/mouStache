import { useEffect, useState } from 'react';
import { Sheet } from '@/components/shared/Sheet';

export const CONFIRM_WORD = 'DELETE';

interface Props {
  open: boolean;
  onClose: () => void;
  total: number;
  pinned: number;
  /** `keepPinned` is true unless the user ticked "Also delete pinned items". */
  onConfirm: (keepPinned: boolean) => void;
}

const plural = (n: number) => `${n} item${n === 1 ? '' : 's'}`;

export function DeleteAllSheet({ open, onClose, total, pinned, onConfirm }: Props) {
  const [typed, setTyped] = useState('');
  const [includePinned, setIncludePinned] = useState(false);

  useEffect(() => {
    if (!open) {
      setTyped('');
      setIncludePinned(false);
    }
  }, [open]);

  const keepPinned = !includePinned;
  const count = keepPinned ? total - pinned : total;
  const valid = typed.trim() === CONFIRM_WORD && count > 0;
  const submit = () => {
    if (valid) onConfirm(keepPinned);
  };

  return (
    <Sheet open={open} onClose={onClose} title="Delete all" crumb="~/moustache/delete">
      <form
        className="space-y-4 px-3.5 py-4"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <p className="text-[13px] leading-5">
          {count > 0 ? (
            <>
              This permanently deletes <strong>{plural(count)}</strong>
              {keepPinned && pinned > 0 ? ` and keeps ${pinned} pinned` : ''}. This can’t be undone.
            </>
          ) : (
            'Nothing to delete — every item is pinned. Tick the box below to include pinned items.'
          )}
        </p>

        {pinned > 0 && (
          <label className="flex items-center gap-2.5 text-[13px]">
            <input type="checkbox" checked={includePinned} onChange={(e) => setIncludePinned(e.target.checked)} />
            Also delete pinned items ({pinned})
          </label>
        )}

        <label className="block space-y-1.5 text-[12.5px] text-label-secondary">
          <span>
            Type <span className="font-mono font-semibold text-label-primary">{CONFIRM_WORD}</span> to confirm
          </span>
          <input
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            type="text"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            aria-label={`Type ${CONFIRM_WORD} to confirm`}
            className="h-9 w-full rounded-[10px] bg-hover px-2.5 font-mono text-[13.5px] text-label-primary outline-none focus:bg-elevated focus:shadow-[0_0_0_2px_var(--accent)]"
          />
        </label>

        <div className="flex gap-2">
          <button type="button" onClick={onClose} className="h-9 flex-1 rounded-lg bg-hover text-[12.5px] font-medium hover:bg-active">
            Cancel
          </button>
          <button
            type="submit"
            disabled={!valid}
            aria-disabled={!valid}
            className="h-9 flex-1 rounded-lg bg-tag-error text-[12.5px] font-semibold text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100"
          >
            {count > 0 ? `Delete ${plural(count)}` : 'Delete'}
          </button>
        </div>
      </form>
    </Sheet>
  );
}
