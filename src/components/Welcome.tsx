import { useRef, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, FileText, Layers, Mail, MousePointer2, X } from 'lucide-react';
import { PROFILE_DATA } from '../data/profile';
import { useDialog } from '../hooks/useDialog';
import { sendHello, type HelloPayload } from '../lib/visitor';

type Step = 'tour' | 'form' | 'done';

const TIPS = [
  { icon: MousePointer2, title: 'Scroll to explore', text: 'Selected work first, then experience, skills and research.' },
  { icon: Layers, title: 'Open any project', text: 'Each card opens a case study with the problem, stack and results.' },
  { icon: FileText, title: 'Grab the CV', text: 'The CV button in the header downloads a PDF copy.' },
  { icon: Mail, title: 'Get in touch', text: 'The contact section at the end has email, GitHub and LinkedIn.' },
];

const REASONS = ['Hiring for a role', 'Freelance project', 'Collaboration', 'Just browsing', 'Other'];

const EMPTY: HelloPayload = { name: '', email: '', company: '', reason: '', message: '', website: '' };

export function Welcome({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState<Step>('tour');
  const [form, setForm] = useState<HelloPayload>(EMPTY);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  useDialog(ref, onClose);

  const update = (key: keyof HelloPayload) => (e: { target: { value: string } }) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError(null);
    try {
      await sendHello(form);
      setStep('done');
    } catch {
      setError(`Couldn't send right now. You can email ${PROFILE_DATA.contact.email} instead.`);
    } finally {
      setSending(false);
    }
  };

  const field = 'w-full rounded-xl border border-line-strong bg-white/70 px-4 py-3 text-sm text-fg placeholder:text-subtle focus:border-deep focus:outline-none';

  return (
    <motion.div
      className="fixed inset-0 z-[180] flex items-end justify-center bg-ink/45 p-0 backdrop-blur-md sm:items-center sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        data-lenis-prevent
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-paper p-6 shadow-2xl sm:rounded-[2rem] sm:p-8"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close welcome"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line-strong text-fg transition-colors hover:bg-ink hover:text-paper"
        >
          <X className="h-4 w-4" />
        </button>

        <span className="font-mono text-xs uppercase tracking-[0.2em] text-deep">
          {step === 'tour' ? 'Welcome' : step === 'form' ? 'Say hello' : 'Thank you'}
        </span>

        {step === 'tour' && (
          <>
            <h2 id="welcome-title" className="mt-2 pr-10 font-display text-4xl leading-tight">
              Hi, I'm {PROFILE_DATA.shortName}. Glad you're here.
            </h2>
            <p className="mt-3 text-sm text-muted">{PROFILE_DATA.tagline} Here's how to find your way around:</p>
            <ul className="mt-6 space-y-4">
              {TIPS.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/60 text-deep">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{title}</span>
                    <span className="block text-sm text-muted">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={onClose} className="btn btn-primary flex-1">
                <span>Start exploring</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setStep('form')} className="btn btn-ghost flex-1">
                Introduce yourself
              </button>
            </div>
          </>
        )}

        {step === 'form' && (
          <form onSubmit={submit} className="mt-2 space-y-4">
            <h2 id="welcome-title" className="pr-10 font-display text-4xl leading-tight">Who's visiting?</h2>
            <p className="text-sm text-muted">Optional, and it takes about 30 seconds. I read every note and reply to the ones that ask a question.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="space-y-1.5">
                <span className="text-xs font-semibold">Name *</span>
                <input required maxLength={100} autoComplete="name" value={form.name} onChange={update('name')} className={field} placeholder="Your name" />
              </label>
              <label className="space-y-1.5">
                <span className="text-xs font-semibold">Email *</span>
                <input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={update('email')} className={field} placeholder="you@company.com" />
              </label>
            </div>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold">Company / role</span>
              <input maxLength={150} autoComplete="organization" value={form.company} onChange={update('company')} className={field} placeholder="e.g. Recruiter at Acme" />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold">What brings you here?</span>
              <select value={form.reason} onChange={update('reason')} className={field}>
                <option value="">Choose one</option>
                {REASONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold">Message</span>
              <textarea rows={3} maxLength={2000} value={form.message} onChange={update('message')} className={field} placeholder="Anything you'd like me to know" />
            </label>
            {/* Honeypot for bots: hidden from people and screen readers. */}
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={update('website')} className="hidden" />
            <p className="text-xs text-subtle">Your details are only used to reply to you. They're never shared or sold.</p>
            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
            <div className="flex flex-col gap-3 sm:flex-row">
              <button type="submit" disabled={sending} className="btn btn-primary flex-1 disabled:opacity-60">
                {sending ? 'Sending…' : 'Send'}
              </button>
              <button type="button" onClick={() => setStep('tour')} className="btn btn-ghost flex-1">Back</button>
            </div>
          </form>
        )}

        {step === 'done' && (
          <div className="mt-2 space-y-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-2 text-deep-3">
              <Check className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 id="welcome-title" className="font-display text-4xl leading-tight">Thanks, {form.name.split(' ')[0]}!</h2>
            <p className="text-sm text-muted">I got your note and will get back to you at {form.email} if it calls for a reply. Enjoy the site.</p>
            <button type="button" onClick={onClose} className="btn btn-primary w-full">
              <span>Start exploring</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
