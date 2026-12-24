'use client';

import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

// Only the active sheet exists in the DOM. Closing removes the backdrop and panel
// immediately; no animation, timer or deferred mount can resurrect them.
export function Sheet({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    const lock = matchMedia('(pointer: fine)').matches;
    if (lock) document.body.style.overflow = 'hidden';

    // Focus only while the same sheet is still mounted.
    const frame = requestAnimationFrame(() => {
      const current = panel.current;
      if (!current?.isConnected) return;
      const target = current.querySelector<HTMLElement>('input[data-autofocus]') ?? current;
      target.focus({ preventScroll: true });
    });
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      if (event.key !== 'Tab' || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === panel.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKey);
      if (lock) document.body.style.overflow = overflow;
      if (previous?.isConnected) previous.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div data-sheet-layer className="fixed inset-0 z-[70] flex items-end justify-center lg:items-start lg:pt-[12vh]">
      <div className="absolute inset-0 touch-none bg-[#040b0c]/60" onClick={onClose} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={`relative flex max-h-[88vh] max-h-[88dvh] min-w-0 w-full flex-col overflow-hidden rounded-t-[1.75rem] border border-line bg-bg text-ink shadow-lift outline-none lg:rounded-[1.75rem] ${wide ? 'lg:max-w-2xl' : 'lg:max-w-lg'}`}
      >
        <div className="flex shrink-0 items-center justify-between px-5 pt-3 pb-2">
          <h2 className="pt-3 font-display text-xl font-bold">{title}</h2>
          <button type="button" onClick={onClose} className="mt-2 grid size-11 shrink-0 place-items-center rounded-full bg-surface-2 transition hover:bg-line" aria-label="Close">
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-2 pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest('a[href]')) onClose();
          }}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
