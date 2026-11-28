import { useCallback, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2, X } from 'lucide-react';
import type { Honor } from '../data/education';
import { useDialog } from '../hooks/useDialog';

function Viewer({ src, label, onClose }: { src: string; label: string; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useDialog(ref, onClose);

  return (
    <motion.div
      className="fixed inset-0 z-[180] flex items-center justify-center bg-ink/80 p-3 backdrop-blur-md sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        data-lenis-prevent
        className="on-dark flex w-full max-w-5xl flex-col items-end gap-3"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" onClick={onClose} aria-label="Close certificate" className="flex h-11 w-11 items-center justify-center rounded-full bg-paper text-ink">
          <X className="h-5 w-5" />
        </button>
        <img src={src} alt={label} className="max-h-[80vh] w-full rounded-xl object-contain" />
      </motion.div>
    </motion.div>
  );
}

/** Small certificate thumbnail (or text button) that opens the full image. */
export function Certificate({ honor, variant = 'thumbnail' }: { honor: Honor; variant?: 'thumbnail' | 'button' }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  if (!honor.certificate) return null;

  const src = `${import.meta.env.BASE_URL}${honor.certificate}`;
  const label = `${honor.title} certificate, ${honor.issuer}, ${honor.year}`;

  return (
    <>
      {variant === 'thumbnail' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-label={`View ${label}`}
          className="group relative block w-28 shrink-0 overflow-hidden rounded-lg border border-line-strong bg-white sm:w-32"
        >
          <img src={src} alt="" loading="lazy" width={1600} height={1130} className="h-auto w-full transition-transform duration-500 group-hover:scale-110" />
          <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-paper">
            <Maximize2 className="h-3 w-3" aria-hidden="true" />
          </span>
        </button>
      ) : (
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="btn btn-ghost mt-3 !px-4 !py-2.5 text-xs">
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>View certificate</span>
        </button>
      )}
      {/* Portal: the card is transformed, which would otherwise trap a fixed overlay. */}
      {createPortal(
        <AnimatePresence>{open && <Viewer src={src} label={label} onClose={close} />}</AnimatePresence>,
        document.body,
      )}
    </>
  );
}
