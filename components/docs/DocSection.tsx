import { AlertTriangle, CheckCircle2, Info, OctagonAlert } from "lucide-react";
import { cn } from "@/lib/utils";

interface DocSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function DocSection({ title, children, className }: DocSectionProps) {
  const id = slug(title);
  return (
    <section id={id} className={cn("mb-12 scroll-mt-24", className)}>
      <h2 className="group mb-5 flex items-center gap-3 font-display text-[1.25rem] font-bold tracking-tight text-ink dark:text-[var(--c-fg)]">
        <span className="h-px w-6 bg-brand-600/60" aria-hidden />
        {title}
        <a href={`#${id}`} aria-label={`Link to ${title}`} className="text-base font-normal text-brand-600 opacity-0 transition-opacity group-hover:opacity-100">
          #
        </a>
      </h2>
      {children}
    </section>
  );
}

interface DocCalloutProps {
  type?: "info" | "warning" | "danger" | "success";
  title?: string;
  children: React.ReactNode;
}

export function DocCallout({ type = "info", title, children }: DocCalloutProps) {
  const styles = {
    info: { box: "border-brand-200 bg-brand-50/70 dark:border-brand-900 dark:bg-brand-900/15", icon: Info, tint: "bg-brand-600 text-white", text: "text-brand-800 dark:text-brand-200" },
    warning: { box: "border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-900/10", icon: AlertTriangle, tint: "bg-amber-500 text-white", text: "text-amber-800 dark:text-amber-200" },
    danger: { box: "border-red-200 bg-red-50/70 dark:border-red-900/60 dark:bg-red-900/10", icon: OctagonAlert, tint: "bg-red-600 text-white", text: "text-red-800 dark:text-red-200" },
    success: { box: "border-lime-300/70 bg-lime-200/30 dark:border-brand-800 dark:bg-brand-900/20", icon: CheckCircle2, tint: "bg-lime-300 text-forest", text: "text-forest dark:text-lime-200" },
  }[type];
  const Icon = styles.icon;

  return (
    <div className={cn("my-6 flex gap-4 rounded-2xl border p-4 sm:p-5", styles.box)}>
      <span className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-xl", styles.tint)}>
        <Icon size={16} />
      </span>
      <div className="min-w-0">
        {title && <p className={cn("mb-1 text-sm font-semibold", styles.text)}>{title}</p>}
        <div className="text-[0.9rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">{children}</div>
      </div>
    </div>
  );
}
