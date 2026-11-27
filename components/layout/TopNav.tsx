"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect, useMemo } from "react";
import { Search, X, Command, Sun, Moon, Menu, ArrowRight, CornerDownLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { ALL_NAV_ITEMS } from "@/lib/nav";
import { MethodBadge } from "@/components/ui/MethodBadge";
import { SidebarNav } from "@/components/layout/Sidebar";
import { useTheme } from "next-themes";
import type { HttpMethod } from "@/types";

const SITE = "https://www.bigbrosai.com";
const DASHBOARD = "https://dashboard.bigbrosai.com";

export const HEADER_LINKS = [
  { label: "Platform guides", href: "/docs/guides", match: ["/docs/guides"] },
  { label: "API guides", href: "/docs/getting-started", match: ["/docs/getting-started", "/docs/authentication", "/docs/rate-limits", "/docs/errors"] },
  { label: "WhatsApp API", href: "/docs/whatsapp/api-campaign", match: ["/docs/whatsapp"] },
  { label: "Email API", href: "/docs/email/send", match: ["/docs/email"] },
  { label: "Changelog", href: "/docs/changelog", match: ["/docs/changelog"] },
];

function SearchModal({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q
      ? ALL_NAV_ITEMS.filter((i) => [i.label, i.id, i.section].some((s) => s.toLowerCase().includes(q)))
      : ALL_NAV_ITEMS.filter((i) => ["getting-started", "authentication", "wa-api-campaign", "email-send", "errors"].includes(i.id));
    return list.slice(0, 8);
  }, [query]);

  useEffect(() => {
    inputRef.current?.focus();
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  useEffect(() => setActive(0), [query]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    if (e.key === "Enter" && results[active]) { window.location.href = results[active].href; onClose(); }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-forest/40 px-4 pt-24 backdrop-blur-sm" onClick={onClose}>
      <div
        role="dialog"
        aria-label="Search documentation"
        className="w-full max-w-xl animate-fade-in overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lift dark:border-[var(--c-line-strong)] dark:bg-[var(--c-subtle)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-3.5 dark:border-[var(--c-line)]">
          <Search size={17} className="shrink-0 text-brand-600" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search endpoints, guides, webhooks…"
            className="flex-1 bg-transparent text-[0.95rem] text-ink outline-none placeholder:text-ink-400 dark:text-[var(--c-fg)]"
          />
          <button onClick={onClose} aria-label="Close search" className="rounded-md p-1 text-ink-400 hover:bg-gray-100 dark:hover:bg-[var(--c-inset)]">
            <X size={15} />
          </button>
        </div>
        {results.length > 0 ? (
          <div className="max-h-96 overflow-y-auto p-2">
            {!query && <p className="px-3 pb-1 pt-2 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-ink-500">Popular</p>}
            <ul>
              {results.map((item, i) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors",
                      i === active ? "bg-brand-50 dark:bg-[var(--c-inset)]" : ""
                    )}
                  >
                    {item.method ? <MethodBadge method={item.method as HttpMethod} size="sm" /> : <span className="w-9" />}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-ink dark:text-[var(--c-fg)]">{item.label}</p>
                      <p className="truncate text-[0.72rem] text-ink-500 dark:text-[var(--c-faint)]">{item.section}</p>
                    </div>
                    {i === active && <CornerDownLeft size={13} className="text-brand-600" />}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="px-4 py-10 text-center text-sm text-ink-500">No results for &quot;{query}&quot;</div>
        )}
        <div className="flex items-center gap-4 border-t border-gray-200 bg-gray-50 px-4 py-2 font-mono text-[0.68rem] text-ink-500 dark:border-[var(--c-line)] dark:bg-[var(--c-bg)]">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";
  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-ink-600 transition-colors hover:text-ink dark:border-[var(--c-line-strong)] dark:bg-[var(--c-subtle)] dark:text-[var(--c-muted)] dark:hover:text-[var(--c-fg)]"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="BigBrosAI Docs home">
      <Image src="/logo.png" alt="BigBrosAI" width={150} height={40} className="block h-8 w-auto dark:hidden" priority />
      <Image src="/logo-black.png" alt="BigBrosAI" width={150} height={40} className="hidden h-8 w-auto dark:block" priority />
      <span className="rounded-full bg-lime-300 px-2 py-0.5 font-mono text-[0.66rem] font-bold uppercase tracking-wider text-forest">Docs</span>
    </Link>
  );
}

export function TopNav() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setSearchOpen(true); }
      if (e.key === "/" && !(e.target instanceof HTMLInputElement) && !(e.target instanceof HTMLTextAreaElement)) { e.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-gray-200/80 bg-white/80 backdrop-blur-xl dark:border-[var(--c-line)] dark:bg-[color-mix(in_srgb,var(--c-bg)_85%,transparent)]">
        <div className="flex h-full items-center gap-3 px-4 sm:px-6">
          <button
            onClick={() => setMenuOpen(true)}
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-600 hover:bg-gray-100 dark:text-[var(--c-muted)] dark:hover:bg-[var(--c-subtle)] lg:hidden"
            aria-label="Open navigation"
          >
            <Menu size={18} />
          </button>
          <Logo />

          <nav aria-label="Primary" className="ml-6 hidden items-center gap-1 md:flex">
            {HEADER_LINKS.map((l) => {
              const on = l.match.some((m) => pathname.startsWith(m));
              return (
                <Link
                  key={l.label}
                  href={l.href}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-[0.86rem] font-medium transition-colors",
                    on ? "bg-brand-50 text-brand-800 dark:bg-[var(--c-subtle)] dark:text-brand-300" : "text-ink-600 hover:text-ink dark:text-[var(--c-muted)] dark:hover:text-[var(--c-fg)]"
                  )}
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex-1" />

          <button
            onClick={() => setSearchOpen(true)}
            className="hidden min-w-[220px] items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3.5 py-2 text-ink-500 transition-colors hover:border-brand-300 dark:border-[var(--c-line-strong)] dark:bg-[var(--c-subtle)] dark:text-[var(--c-faint)] sm:flex"
          >
            <Search size={14} />
            <span className="flex-1 text-left text-[0.82rem]">Search docs…</span>
            <span className="flex items-center gap-0.5 rounded-md border border-gray-200 bg-white px-1.5 py-0.5 font-mono text-[0.65rem] dark:border-[var(--c-line-strong)] dark:bg-[var(--c-inset)]">
              <Command size={9} />K
            </span>
          </button>
          <button onClick={() => setSearchOpen(true)} className="flex h-9 w-9 items-center justify-center rounded-full text-ink-600 sm:hidden" aria-label="Search docs">
            <Search size={17} />
          </button>

          <ThemeToggle />

          <a href={DASHBOARD} className="hidden text-[0.86rem] font-medium text-ink-600 hover:text-ink dark:text-[var(--c-muted)] dark:hover:text-[var(--c-fg)] xl:block">
            Dashboard
          </a>
          <a
            href={`${DASHBOARD}?utm_source=docs&utm_medium=header`}
            className="group hidden items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-[0.84rem] font-semibold text-white transition-colors hover:bg-forest-700 dark:bg-brand-600 dark:hover:bg-brand-500 sm:inline-flex"
          >
            Get API key <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-label="Navigation">
          <div className="absolute inset-0 bg-forest/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[86%] max-w-[320px] animate-slide-in overflow-y-auto bg-white px-3 pb-10 pt-4 shadow-lift dark:bg-[var(--c-bg)]">
            <div className="mb-5 flex items-center justify-between px-2">
              <Logo />
              <button onClick={() => setMenuOpen(false)} className="rounded-full p-2 text-ink-600 hover:bg-gray-100" aria-label="Close navigation">
                <X size={17} />
              </button>
            </div>
            <div className="mb-5 grid grid-cols-2 gap-2 px-1">
              {HEADER_LINKS.map((l) => (
                <Link key={l.label} href={l.href} className="rounded-xl border border-gray-200 px-3 py-2 text-center text-[0.82rem] font-medium text-ink-600 dark:border-[var(--c-line)] dark:text-[var(--c-muted)]">
                  {l.label}
                </Link>
              ))}
            </div>
            <SidebarNav onNavigate={() => setMenuOpen(false)} />
            <a href={SITE} className="mt-4 block px-3 text-[0.8rem] text-ink-500">← Back to bigbrosai.com</a>
          </div>
        </div>
      )}

      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </>
  );
}
