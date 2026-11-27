import Link from "next/link";
import {
  AlertTriangle, ArrowRight, BarChart2, CheckCircle2, ChevronRight, Clock, LayoutTemplate, Lightbulb, Megaphone, Rocket, UserCog, Users,
  type LucideProps,
} from "lucide-react";
import { guideBySlug, type PlatformGuide } from "@/lib/platform-guides";

export const GUIDE_ICONS: Record<string, React.FC<LucideProps>> = { Rocket, LayoutTemplate, Users, Megaphone, BarChart2, UserCog };

/** Renders a dashboard how-to guide: header, checklist, numbered steps, FAQ and next guides. */
export function GuidePage({ guide: g }: { guide: PlatformGuide }) {
  const Icon = GUIDE_ICONS[g.icon] ?? Rocket;
  const next = g.next.map((s) => guideBySlug[s]).filter(Boolean);

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            name: g.title,
            description: g.subtitle,
            totalTime: `PT${g.minutes}M`,
            step: g.steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: [...s.body, ...(s.bullets ?? [])].join(" ") })),
          }).replace(/</g, "\\u003c"),
        }}
      />

      <header className="mb-10">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-[0.8rem] text-ink-500 dark:text-[var(--c-faint)]">
          <Link href="/docs/guides" className="hover:text-ink dark:hover:text-[var(--c-fg)]">
            Platform guides
          </Link>
          <ChevronRight size={13} />
          <span className="text-ink dark:text-[var(--c-fg)]">{g.title}</span>
        </nav>
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-lime-300">
            <Icon size={22} />
          </span>
          <div>
            <h1 className="font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink dark:text-[var(--c-fg)] sm:text-[2.4rem]">{g.title}</h1>
            <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">{g.subtitle}</p>
            <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[0.78rem] font-semibold text-brand-800 dark:bg-[var(--c-subtle)] dark:text-brand-300">
              <Clock size={13} /> About {g.minutes} minutes · {g.steps.length} steps
            </p>
          </div>
        </div>
      </header>

      <section className="mb-12 rounded-2xl border border-gray-200 bg-white p-5 dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)] sm:p-6">
        <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-brand-700 dark:text-brand-400">Before you start</p>
        <ul className="mt-3 space-y-2">
          {g.before.map((b) => (
            <li key={b} className="flex gap-2.5 text-[0.92rem] text-ink-600 dark:text-[var(--c-muted)]">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-600" /> {b}
            </li>
          ))}
        </ul>
      </section>

      <ol className="relative space-y-10 border-l-2 border-dashed border-brand-200 pl-8 dark:border-[var(--c-line-strong)]">
        {g.steps.map((s, i) => (
          <li key={s.title} id={`step-${i + 1}`} className="relative scroll-mt-24">
            <span className="absolute -left-[3.05rem] flex h-9 w-9 items-center justify-center rounded-full bg-forest font-display text-sm font-bold text-lime-300 ring-4 ring-[var(--c-page)]">
              {i + 1}
            </span>
            <h2 className="font-display text-[1.25rem] font-bold tracking-tight text-ink dark:text-[var(--c-fg)]">{s.title}</h2>
            {s.where && (
              <p className="mt-2 inline-flex flex-wrap items-center gap-1 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-1 font-mono text-[0.75rem] text-ink-600 dark:border-[var(--c-line)] dark:bg-[var(--c-inset)] dark:text-[var(--c-muted)]">
                {s.where.map((w, k) => (
                  <span key={w} className="inline-flex items-center gap-1">
                    {k > 0 && <ChevronRight size={11} className="opacity-60" />}
                    {w}
                  </span>
                ))}
              </p>
            )}
            {s.body.map((p) => (
              <p key={p.slice(0, 30)} className="mt-3 text-[0.97rem] leading-[1.75] text-ink-600 dark:text-[var(--c-muted)]">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="mt-3 space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[0.95rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" /> {b}
                  </li>
                ))}
              </ul>
            )}
            {s.tip && (
              <p className="mt-4 flex gap-3 rounded-xl border border-lime-300/70 bg-lime-200/30 p-3.5 text-[0.88rem] leading-relaxed text-ink dark:border-brand-800 dark:bg-brand-900/20 dark:text-[var(--c-fg-soft)]">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-brand-700 dark:text-lime-300" /> {s.tip}
              </p>
            )}
            {s.warning && (
              <p className="mt-4 flex gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-[0.88rem] leading-relaxed text-amber-900 dark:border-amber-900/60 dark:bg-amber-900/10 dark:text-amber-200">
                <AlertTriangle size={16} className="mt-0.5 shrink-0" /> {s.warning}
              </p>
            )}
          </li>
        ))}
      </ol>

      <section className="mt-14">
        <h2 className="font-display text-[1.25rem] font-bold tracking-tight text-ink dark:text-[var(--c-fg)]">Common questions</h2>
        <div className="mt-4 divide-y divide-gray-200 rounded-2xl border border-gray-200 bg-white dark:divide-[var(--c-line)] dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
          {g.faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink dark:text-[var(--c-fg)]">
                {f.q}
                <ChevronRight size={16} className="shrink-0 text-ink-400 transition-transform group-open:rotate-90" />
              </summary>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {next.length > 0 && (
        <section className="mt-12">
          <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-brand-700 dark:text-brand-400">Up next</p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {next.map((n) => {
              const NIcon = GUIDE_ICONS[n.icon] ?? Rocket;
              return (
                <Link key={n.slug} href={`/docs/guides/${n.slug}`} className="group flex items-center gap-3 rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-brand-300 hover:shadow-float dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-[var(--c-inset)] dark:text-brand-300">
                    <NIcon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-ink dark:text-[var(--c-fg)]">{n.title}</span>
                    <span className="block truncate text-[0.8rem] text-ink-500 dark:text-[var(--c-faint)]">{n.subtitle}</span>
                  </span>
                  <ArrowRight size={16} className="text-ink-400 transition-transform group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
