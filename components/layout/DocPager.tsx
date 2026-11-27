"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Mail, MessageCircle } from "lucide-react";
import { ALL_NAV_ITEMS } from "@/lib/nav";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

/** Previous / next links from the sidebar order, plus a help strip, at the end of every docs page. */
export function DocPager() {
  const pathname = usePathname();
  const items = ALL_NAV_ITEMS.filter((i) => i.badge !== "Soon");
  const idx = items.findIndex((i) => i.href === pathname);
  const prev = idx > 0 ? items[idx - 1] : undefined;
  const next = idx >= 0 && idx < items.length - 1 ? items[idx + 1] : undefined;

  return (
    <div className="mt-16">
      {(prev || next) && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={prev.href} className="group rounded-2xl border border-gray-200 bg-white p-4 transition-all hover:border-brand-300 hover:shadow-float dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
              <span className="flex items-center gap-1.5 text-[0.75rem] text-ink-500 dark:text-[var(--c-faint)]">
                <ArrowLeft size={13} className="transition-transform group-hover:-translate-x-0.5" /> Previous
              </span>
              <span className="mt-1 block font-semibold text-ink dark:text-[var(--c-fg)]">{prev.label}</span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={next.href} className="group rounded-2xl border border-gray-200 bg-white p-4 text-right transition-all hover:border-brand-300 hover:shadow-float dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
              <span className="flex items-center justify-end gap-1.5 text-[0.75rem] text-ink-500 dark:text-[var(--c-faint)]">
                Next <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="mt-1 block font-semibold text-ink dark:text-[var(--c-fg)]">{next.label}</span>
            </Link>
          )}
        </div>
      )}

      <div className="mt-10 flex flex-col gap-4 border-t border-gray-200 pt-6 text-[0.84rem] text-ink-600 dark:border-[var(--c-line)] dark:text-[var(--c-muted)] sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2">
          <MessageCircle size={15} className="text-brand-600" /> Was this page helpful? Tell us what to improve.
        </p>
        <div className="flex flex-wrap gap-2">
          <a
            href="https://wa.me/918279305027?text=Hi%20BigBrosAI%2C%20feedback%20on%20the%20docs%3A%20"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 font-medium transition-colors hover:border-[#25D366] dark:border-[var(--c-line)]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp
          </a>
          <a href="mailto:support@bigbrosai.com?subject=Docs%20feedback" className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 font-medium transition-colors hover:border-brand-300 dark:border-[var(--c-line)]">
            <Mail size={14} className="text-brand-600" /> support@bigbrosai.com
          </a>
        </div>
      </div>
    </div>
  );
}
