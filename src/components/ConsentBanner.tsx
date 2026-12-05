import { motion } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

/** Small, honest notice about the visit log. Non-blocking; the footer's Privacy link reopens it. */
export function ConsentBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <motion.div
      role="region"
      aria-label="Privacy notice"
      className="fixed inset-x-3 bottom-3 z-[150] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="on-dark rounded-3xl border border-white/10 bg-ink p-5 text-paper shadow-2xl">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-accent">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="space-y-1.5">
            <p className="text-sm font-semibold">No cookies, no ads</p>
            <p className="text-xs leading-relaxed text-paper/70">
              I keep a simple visit log (country, device, and the link you came from) so I know my site is reaching people.
              It's never shared or sold. Your name and email are only stored if you send them to me yourself.
            </p>
          </div>
        </div>
        <button type="button" onClick={onDismiss} className="btn btn-light mt-4 w-full !py-3 text-xs">Got it</button>
      </div>
    </motion.div>
  );
}
