import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, LifeBuoy } from "lucide-react";
import { GUIDE_ICONS } from "@/components/docs/GuidePage";
import { platformGuides } from "@/lib/platform-guides";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Rocket } from "lucide-react";

export const metadata: Metadata = {
  title: "Platform guides",
  description: "Step-by-step guides to the BigBrosAI dashboard: connect WhatsApp, create templates, import contacts, send your first campaign and read delivery reports.",
  alternates: { canonical: "/docs/guides" },
};

const PATH = ["onboarding", "templates", "contacts", "first-campaign", "delivery-reports"];

export default function GuidesIndex() {
  const ordered = PATH.map((s) => platformGuides.find((g) => g.slug === s)!).filter(Boolean);
  const extra = platformGuides.filter((g) => !PATH.includes(g.slug));

  return (
    <div>
      <header className="mb-10">
        <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.2em] text-brand-700 dark:text-brand-400">
          <span className="h-px w-6 bg-brand-600/50" aria-hidden /> Platform guides
        </p>
        <h1 className="font-display text-[2.2rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink dark:text-[var(--c-fg)] sm:text-[2.7rem]">
          From sign-up to your first delivered campaign
        </h1>
        <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">
          Follow these guides in order to get your business live on WhatsApp with BigBrosAI. No code needed. Developers can jump to the API guides instead.
        </p>
      </header>

      <section>
        <p className="mb-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-500 dark:text-[var(--c-faint)]">Your first day, in order</p>
        <ol className="space-y-3">
          {ordered.map((g, i) => {
            const Icon = GUIDE_ICONS[g.icon] ?? Rocket;
            return (
              <li key={g.slug}>
                <Link
                  href={`/docs/guides/${g.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)] sm:p-5"
                >
                  <span className="font-display text-2xl font-bold text-brand-600/30 dark:text-brand-400/30">0{i + 1}</span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-forest text-lime-300 transition-transform duration-500 group-hover:-rotate-6">
                    <Icon size={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[1.05rem] font-bold tracking-tight text-ink dark:text-[var(--c-fg)]">{g.title}</span>
                    <span className="mt-0.5 block text-[0.88rem] text-ink-600 dark:text-[var(--c-muted)]">{g.subtitle}</span>
                  </span>
                  <span className="hidden items-center gap-1 text-[0.78rem] text-ink-500 sm:inline-flex">
                    <Clock size={13} /> {g.minutes} min
                  </span>
                  <ArrowRight size={17} className="text-ink-400 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {extra.length > 0 && (
        <section className="mt-10">
          <p className="mb-4 font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-500 dark:text-[var(--c-faint)]">For growing teams</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {extra.map((g) => {
              const Icon = GUIDE_ICONS[g.icon] ?? Rocket;
              return (
                <Link key={g.slug} href={`/docs/guides/${g.slug}`} className="group flex gap-4 rounded-2xl border border-gray-200 bg-white p-5 transition-all hover:border-brand-300 hover:shadow-float dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 dark:bg-[var(--c-inset)] dark:text-brand-300">
                    <Icon size={18} />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink dark:text-[var(--c-fg)]">{g.title}</span>
                    <span className="mt-0.5 block text-[0.86rem] text-ink-600 dark:text-[var(--c-muted)]">{g.subtitle}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <section className="mt-10 flex flex-col gap-4 rounded-2xl bg-forest p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <LifeBuoy size={20} className="mt-0.5 shrink-0 text-lime-300" />
          <div>
            <p className="font-semibold">Want us to set it up with you?</p>
            <p className="mt-0.5 text-[0.88rem] text-white/70">Our onboarding team can connect your number and launch your first campaign with you on a call.</p>
          </div>
        </div>
        <a
          href="https://wa.me/918279305027?text=Hi%20BigBrosAI%2C%20I%27d%20like%20help%20with%20onboarding."
          target="_blank"
          rel="noopener"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-lime-300 px-4 py-2 text-sm font-semibold text-forest transition-colors hover:bg-lime-200"
        >
          <WhatsAppIcon className="h-4 w-4" color="#0B2E23" /> Book onboarding <ArrowUpRight size={14} />
        </a>
      </section>
    </div>
  );
}
