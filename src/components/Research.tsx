import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { RESEARCH_DATA } from '../data/research';
import { Counter } from './ui/Counter';
import { Reveal } from './ui/Reveal';
import { SectionHeading } from './ui/SectionHeading';
import { SpotlightCard } from './ui/SpotlightCard';

function decimalsOf(value: string): number {
  const dot = value.indexOf('.');
  return dot === -1 ? 0 : value.length - dot - 1;
}

const METRIC_TINTS = ['bg-accent/55', 'bg-accent-2/55', 'bg-accent-3/55'];

function ChipList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="space-y-3">
      <h4 className="font-mono text-xs uppercase tracking-wider text-subtle">{title}</h4>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="chip !text-fg">{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function Research() {
  const { links } = RESEARCH_DATA;
  const linkList: { label: string; href: string }[] = [];
  if (links?.paper) linkList.push({ label: 'Paper', href: links.paper });
  if (links?.thesis) linkList.push({ label: 'Thesis', href: links.thesis });
  if (links?.repo) linkList.push({ label: 'Code', href: links.repo });

  return (
    <section id="research" className="relative section-pad">
      <div className="page-container">
        <SectionHeading
          index="05"
          eyebrow="Academic research"
          title="Research & Engineering"
          description="Recovering missing values so that the analysis built on the data stays reliable."
        />

        <Reveal className="mt-14">
          <SpotlightCard className="space-y-10 p-6 sm:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="chip chip-accent">{RESEARCH_DATA.period}</span>
                <span className="font-mono text-xs text-muted">{RESEARCH_DATA.context}</span>
              </div>
              <h3 className="mt-4 max-w-3xl font-display text-3xl text-fg sm:text-5xl">{RESEARCH_DATA.title}</h3>
              <p className="mt-3 font-mono text-xs text-deep-2">{RESEARCH_DATA.frameworkName}</p>
              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">{RESEARCH_DATA.description}</p>
            </div>

            <div className="space-y-3">
              <h4 className="font-mono text-xs uppercase tracking-wider text-subtle">{RESEARCH_DATA.resultsContext}</h4>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {RESEARCH_DATA.metrics.map((m, i) => (
                  <div key={m.label} className={`rounded-2xl border border-line p-5 ${METRIC_TINTS[i % METRIC_TINTS.length]}`}>
                    <span className="block font-mono text-xs uppercase tracking-wider text-fg">{m.label}</span>
                    <Counter to={Number(m.value)} decimals={decimalsOf(m.value)} className="mt-2 block font-display text-6xl text-fg" />
                    {m.note && <span className="mt-1 block font-mono text-[11px] text-muted">{m.note}</span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Experiment pipeline with a line that draws itself */}
            <div className="space-y-4">
              <h4 className="font-mono text-xs uppercase tracking-wider text-subtle">How methods were evaluated</h4>
              <div className="relative">
                <motion.div
                  aria-hidden="true"
                  className="absolute left-4 right-4 top-4 hidden h-px origin-left bg-gradient-to-r from-deep via-deep-2 to-deep-3 lg:block"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
                />
                <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {RESEARCH_DATA.steps.map((step, i) => (
                    <li key={step.title}>
                      <Reveal delay={i * 0.12} className="space-y-2">
                        <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-ink font-mono text-xs text-paper">{i + 1}</span>
                        <h5 className="font-display text-2xl text-fg">{step.title}</h5>
                        <p className="text-sm leading-relaxed text-muted">{step.description}</p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 border-t border-line pt-8 md:grid-cols-2">
              <ChipList title="Methods compared" items={RESEARCH_DATA.methods} />
              <ChipList title="Tools" items={RESEARCH_DATA.tools} />
            </div>

            {linkList.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {linkList.map((l) => (
                  <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost !px-4 !py-2.5 text-xs">
                    <span>{l.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
}
