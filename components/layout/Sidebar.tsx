"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen, Rocket, KeyRound, Gauge, AlertCircle,
  MessageSquare, LayoutTemplate, Paperclip, Send,
  Megaphone, CalendarClock, BarChart2,
  UserPlus, UserCog, User, Users,
  Workflow, Zap, TrendingUp, CheckCircle2, FileBarChart,
  Link as LinkIcon, RadioTower, Code2, Terminal, History,
  Mail, MailOpen, MessageCircle, MessagesSquare,
  Smartphone, Instagram, Shield, ShieldCheck, Globe, Webhook,
  List, Inbox, FileText, Settings,
  FilePlus, Pencil, Clock, BadgeCheck, ArrowUpRight, LifeBuoy, Compass,
  type LucideProps,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_STRUCTURE } from "@/lib/nav";
import { MethodBadge } from "@/components/ui/MethodBadge";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import type { NavItem, HttpMethod } from "@/types";

const ICON_MAP: Record<string, React.FC<LucideProps>> = {
  BookOpen, Rocket, KeyRound, Gauge, AlertCircle,
  MessageSquare, LayoutTemplate, Paperclip, Send,
  Megaphone, CalendarClock, BarChart2,
  UserPlus, UserCog, User, Users,
  Workflow, Zap, TrendingUp, CheckCircle2, FileBarChart,
  Link: LinkIcon, RadioTower, Code2, Terminal, History,
  Mail, MailOpen, MessageCircle, MessagesSquare,
  Smartphone, Instagram, Shield, ShieldCheck, Globe, Webhook,
  List, Inbox, FileText, Settings,
  FilePlus, Pencil, Clock, BadgeCheck, Compass,
};

/** Section heading icon: WhatsApp sections get the WhatsApp logo, Email sections a mail icon. */
function SectionIcon({ section }: { section: string }) {
  const s = section.toLowerCase();
  if (s.includes("whatsapp")) return <WhatsAppIcon className="h-3.5 w-3.5" />;
  if (s.includes("email")) return <Mail size={13} className="text-sky-600 dark:text-sky-400" />;
  if (s.includes("guide")) return <Compass size={13} className="text-brand-600 dark:text-brand-400" />;
  if (s.includes("overview")) return <BookOpen size={13} className="text-brand-600 dark:text-brand-400" />;
  return <History size={13} className="text-ink-500 dark:text-[var(--c-faint)]" />;
}

function NavIcon({ name }: { name?: string }) {
  if (!name) return null;
  const Icon = ICON_MAP[name];
  if (!Icon) return null;
  return <Icon size={14} className="shrink-0" />;
}

function SidebarItem({ item, isActive, onNavigate }: { item: NavItem; isActive: boolean; onNavigate?: () => void }) {
  const isSoon = item.badge === "Soon";
  return (
    <Link
      href={isSoon ? "#" : item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group flex items-center gap-2.5 rounded-xl px-3 py-[7px] text-[0.84rem] transition-colors duration-150",
        isActive
          ? "bg-forest font-semibold text-white shadow-float dark:bg-brand-600/20 dark:text-brand-200 dark:shadow-none"
          : "text-ink-600 hover:bg-brand-50 hover:text-ink dark:text-[var(--c-muted)] dark:hover:bg-[var(--c-subtle)] dark:hover:text-[var(--c-fg)]",
        isSoon && "cursor-default opacity-60"
      )}
    >
      <span className={cn("transition-colors", isActive ? "text-lime-300 dark:text-brand-300" : "text-ink-400 group-hover:text-brand-600 dark:text-[var(--c-faint)]")}>
        <NavIcon name={item.icon} />
      </span>
      <span className="flex-1 truncate">{item.label}</span>
      {item.method && !isSoon && <MethodBadge method={item.method as HttpMethod} size="sm" className={isActive ? "border-white/20 bg-white/10 text-lime-200 dark:text-brand-200" : ""} />}
      {item.badge && (
        <span
          className={cn(
            "rounded-full px-1.5 py-0.5 text-[0.6rem] font-bold",
            item.badge === "Soon" ? "bg-gray-100 text-gray-500 dark:bg-[var(--c-inset)]" : isActive ? "bg-lime-300 text-forest" : "bg-lime-200 text-forest"
          )}
        >
          {item.badge}
        </span>
      )}
    </Link>
  );
}

/** The navigation list itself; used in the desktop sidebar and the mobile drawer. */
export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  // Highlight only the most specific item whose href matches the current path.
  const activeHref = NAV_STRUCTURE.flatMap((sec) => sec.items.map((i) => i.href))
    .filter((h) => pathname === h || (h !== "/docs" && pathname.startsWith(`${h}/`)))
    .sort((x, y) => y.length - x.length)[0];
  return (
    <nav aria-label="Documentation">
      {NAV_STRUCTURE.map((section) => (
        <div key={section.section} className="mb-5">
          <p className="mb-1.5 flex items-center gap-2 px-3 font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-ink-500 dark:text-[var(--c-faint)]">
            <SectionIcon section={section.section} />
            {section.section}
          </p>
          <div className="space-y-0.5">
            {section.items.map((item) => {
              const isActive = item.href === activeHref;
              return <SidebarItem key={item.id} item={item} isActive={isActive} onNavigate={onNavigate} />;
            })}
          </div>
        </div>
      ))}
      <div className="mx-1 mt-6 rounded-2xl border border-brand-100 bg-gradient-to-br from-brand-50 to-lime-200/40 p-4 dark:border-[var(--c-line)] dark:from-[var(--c-subtle)] dark:to-transparent">
        <p className="flex items-center gap-2 text-sm font-semibold text-ink dark:text-[var(--c-fg)]">
          <LifeBuoy size={15} className="text-brand-600" /> Need a hand?
        </p>
        <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">Our team replies fastest on WhatsApp.</p>
        <a
          href="https://wa.me/918279305027?text=Hi%20BigBrosAI%2C%20I%20have%20a%20question%20about%20the%20API."
          target="_blank"
          rel="noopener"
          className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-[0.75rem] font-semibold text-white transition-opacity hover:opacity-90"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" color="#fff" /> Chat with us <ArrowUpRight size={12} />
        </a>
      </div>
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-[272px] shrink-0 overflow-y-auto border-r border-gray-200 px-3 pb-16 pt-7 dark:border-[var(--c-line)] lg:block">
      <SidebarNav />
    </aside>
  );
}
