import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { sized } from '@/lib/img';

/** Modal image viewer with keyboard (←, →, Esc), focus trap and focus return. */
export default function Lightbox({ items, index, onClose, onIndex }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const item = items[index];
  const go = (d) => onIndex((index + d + items.length) % items.length);

  useEffect(() => {
    const returnTo = document.activeElement;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      returnTo?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') onIndex((index + 1) % items.length);
      else if (e.key === 'ArrowLeft') onIndex((index - 1 + items.length) % items.length);
      else if (e.key === 'Tab') {
        const els = dialogRef.current.querySelectorAll('button');
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [index, items.length, onClose, onIndex]);

  if (!item) return null;
  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${items.length}: ${item.title}`}
      className="on-ink fixed inset-0 z-[90] grid animate-fade grid-rows-[auto_1fr_auto] bg-ink/[0.97] text-bone"
    >
      <div className="frame flex items-center justify-between gap-4 py-4">
        <p className="font-display text-xl font-bold tabular-nums" aria-live="polite">
          <span className="text-ember">{String(index + 1).padStart(2, '0')}</span>
          <span className="text-caliche"> / {String(items.length).padStart(2, '0')}</span>
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="btn btn-bone btn-sm">
          <X aria-hidden="true" /> Close
        </button>
      </div>
      <div className="relative flex min-h-0 items-center justify-center px-4 sm:px-24" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <img key={item.src} src={sized(item.src, 1600)} alt={item.alt} className="ticket max-h-full max-w-full animate-fade object-contain" />
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="btn btn-ember absolute left-2 top-1/2 !min-h-12 -translate-y-1/2 !px-3.5 sm:left-6">
          <ArrowLeft aria-hidden="true" />
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className="btn btn-ember absolute right-2 top-1/2 !min-h-12 -translate-y-1/2 !px-3.5 sm:right-6">
          <ArrowRight aria-hidden="true" />
        </button>
      </div>
      <div className="frame flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="font-display text-2xl font-bold">{item.title}</p>
        <p className="text-sm text-caliche">
          {item.category} · Representative photo
        </p>
      </div>
    </div>
  );
}
