import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  AlertCircle, ArrowRight, ArrowUpRight, BookOpen, Check, ChevronRight, Gauge, Globe, History, KeyRound, Mail, Rocket,
  ShieldCheck, Webhook, Zap,
} from "lucide-react";
import { TopNav } from "@/components/layout/TopNav";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { MethodBadge } from "@/components/ui/MethodBadge";
import { BrandIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import type { HttpMethod } from "@/types";

export const metadata: Metadata = {
  title: { absolute: "BigBrosAI Docs — WhatsApp Business API & Email API Reference" },
  alternates: { canonical: "/" },
};

const SITE = "https://www.bigbrosai.com";
const DASHBOARD = "https://dashboard.bigbrosai.com";

const CHANNELS: { label: string; live: boolean; icon: React.ReactNode }[] = [
  { label: "WhatsApp", live: true, icon: <WhatsAppIcon className="h-4 w-4" /> },
  { label: "Email", live: true, icon: <Mail size={15} className="text-sky-600" /> },
  { label: "SMS", live: false, icon: <span className="font-mono text-[10px] font-bold text-ink-500">SMS</span> },
  { label: "RCS", live: false, icon: <BrandIcon slug="android" className="h-4 w-4" /> },
  { label: "Instagram", live: false, icon: <BrandIcon slug="instagram" className="h-4 w-4" /> },
];

const START = [
  { icon: Rocket, title: "Getting started", body: "Create an API key and send your first message in minutes.", href: "/docs/getting-started" },
  { icon: KeyRound, title: "Authentication", body: "Authenticate every request with your project API key.", href: "/docs/authentication" },
  { icon: Gauge, title: "Rate limits", body: "Throughput per plan and how to handle 429 responses.", href: "/docs/rate-limits" },
  { icon: AlertCircle, title: "Error codes", body: "Every error the API returns, and how to fix it.", href: "/docs/errors" },
];

const WHATSAPP: { label: string; href: string; method?: HttpMethod; note: string }[] = [
  { label: "API campaign", href: "/docs/whatsapp/api-campaign", method: "POST", note: "Send an approved template to a number" },
  { label: "Webhooks", href: "/docs/whatsapp/webhooks", note: "Delivery, read and reply events" },
  { label: "Templates", href: "/docs/whatsapp/template-list", note: "List, create and send templates" },
  { label: "Business profile", href: "/docs/whatsapp/profile", note: "Profile, display name and verification" },
];

const EMAIL: { label: string; href: string; method?: HttpMethod; note: string }[] = [
  { label: "Send email", href: "/docs/email/send", method: "POST", note: "Transactional email from your domain" },
  { label: "Webhooks", href: "/docs/email/webhooks", note: "Delivered, bounced and complaint events" },
  { label: "Domains", href: "/docs/email/domain-add", note: "Add and verify a sending domain" },
  { label: "Send history", href: "/docs/email/sends", note: "Look up sends and their status" },
];

const REQUEST = `curl -X POST https://api.bigbrosai.com/api/v1/campaign/api-campaign \\
  -H "bigbrosai-api-key: live_YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "campaignName": "order_update",
    "destination": "+919876543210",
    "templateId": "YOUR_TEMPLATE_ID"
  }'`;

const QUICK_EMAIL = `curl -X POST https://api.bigbrosai.com/api/v1/email/send \\
  -H "bigbrosai-api-key: live_YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "from": "hello@yourdomain.com", "to": "user@example.com",
        "subject": "Your order is confirmed", "body_html": "<h1>Thanks!</h1>" }'`;

function Kicker({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.2em] ${light ? "text-lime-300" : "text-brand-700 dark:text-brand-400"}`}>
      <span className={`h-px w-6 ${light ? "bg-lime-300/60" : "bg-brand-600/50"}`} aria-hidden />
      {children}
    </p>
  );
}

function EndpointList({ title, icon, items, href }: { title: string; icon: React.ReactNode; items: typeof WHATSAPP; href: string }) {
  return (
    <div className="flex h-full flex-col rounded-[1.75rem] border border-gray-200 bg-white p-6 shadow-sm dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)] sm:p-7">
      <div className="flex items-center justify-between">
        <p className="flex items-center gap-3 font-display text-xl font-bold tracking-tight">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[var(--c-line)] dark:bg-[var(--c-inset)]">{icon}</span>
          {title}
        </p>
        <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-400">
          Open <ArrowRight size={14} />
        </Link>
      </div>
      <ul className="mt-5 flex-1 divide-y divide-gray-200 dark:divide-[var(--c-line)]">
        {items.map((it) => (
          <li key={it.href}>
            <Link href={it.href} className="group flex items-center gap-3 py-3">
              <span className="w-12 shrink-0">{it.method ? <MethodBadge method={it.method} size="sm" /> : <span className="font-mono text-[10px] font-bold uppercase tracking-wide text-ink-400">Guide</span>}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink group-hover:text-brand-700 dark:text-[var(--c-fg)] dark:group-hover:text-brand-300">{it.label}</span>
                <span className="block truncate text-[0.82rem] text-ink-500 dark:text-[var(--c-faint)]">{it.note}</span>
              </span>
              <ChevronRight size={16} className="text-ink-400 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--c-page)] text-ink dark:text-[var(--c-fg)]">
      <TopNav />

      {/* hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="bg-mesh absolute inset-0" />
        <div aria-hidden className="bg-dots absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_80%)]" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_1fr] [&>*]:min-w-0">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3 py-1.5 text-[0.78rem] font-semibold text-brand-800 shadow-sm backdrop-blur dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)] dark:text-brand-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
              </span>
              API v1 is live · 300 free emails a day
            </span>
            <h1 className="mt-7 font-display text-[2.7rem] font-bold leading-[1.03] tracking-[-0.045em] sm:text-[3.9rem]">
              Build on WhatsApp and email <span className="text-gradient-brand">with one API</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">
              Send WhatsApp templates and transactional email, receive delivery events by webhook, and manage templates, profiles and domains, all with a single API key.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/docs/getting-started" className="group inline-flex h-12 items-center gap-2 rounded-full bg-forest px-6 text-[0.95rem] font-semibold text-white shadow-lift transition-colors hover:bg-forest-700 dark:bg-brand-600 dark:hover:bg-brand-500">
                Quickstart <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link href="/docs/whatsapp/api-campaign" className="inline-flex h-12 items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-6 text-[0.95rem] font-semibold text-ink backdrop-blur transition-colors hover:border-brand-300 dark:border-[var(--c-line-strong)] dark:bg-[var(--c-subtle)] dark:text-[var(--c-fg)]">
                API reference <ChevronRight size={16} />
              </Link>
            </div>
            <ul className="mt-9 flex flex-wrap gap-2">
              {CHANNELS.map((c) => (
                <li
                  key={c.label}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.8rem] font-semibold ${
                    c.live ? "border-gray-200 bg-white text-ink dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)] dark:text-[var(--c-fg)]" : "border-dashed border-gray-300 text-ink-500 dark:border-[var(--c-line-strong)] dark:text-[var(--c-faint)]"
                  }`}
                >
                  {c.icon} {c.label}
                  <span className={`rounded-full px-1.5 text-[0.6rem] font-bold ${c.live ? "bg-lime-300 text-forest" : "bg-gray-100 text-ink-500 dark:bg-[var(--c-inset)]"}`}>{c.live ? "LIVE" : "SOON"}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div aria-hidden className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgba(190,242,100,0.35),transparent)]" />
            <div className="relative">
              <CodeBlock code={REQUEST} lang="bash" filename="Send a WhatsApp template" showLineNumbers={false} />
              <div className="relative -mt-4 ml-auto w-[88%] animate-float">
                <CodeBlock code={`{\n  "data": {\n    "messaging_product": "whatsapp",\n    "messages": [{ "id": "wamid.HBgM..." }]\n  },\n  "message": "Template message sent successfully"\n}`} lang="json" filename="200 OK" showLineNumbers={false} />
              </div>
            </div>
            <div className="absolute -left-4 top-1/2 hidden items-center gap-2.5 rounded-2xl border border-gray-200 bg-white px-3 py-2.5 shadow-lift dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)] sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#25D366]/10">
                <WhatsAppIcon className="h-4 w-4" />
              </span>
              <span className="text-[0.78rem] leading-tight">
                <span className="block font-semibold">Delivered</span>
                <span className="text-ink-500 dark:text-[var(--c-faint)]">via webhook</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* start here */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Kicker>Start here</Kicker>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Everything you need to make your first call</h2>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {START.map((s) => (
            <li key={s.href}>
              <Link href={s.href} className="group flex h-full flex-col rounded-3xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-lime-300 transition-transform duration-500 group-hover:-rotate-6">
                  <s.icon size={20} />
                </span>
                <span className="mt-5 font-display text-lg font-bold tracking-tight">{s.title}</span>
                <span className="mt-1.5 flex-1 text-[0.92rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">{s.body}</span>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-400">
                  Read <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* api groups */}
      <section className="border-y border-gray-200 bg-white/60 py-16 dark:border-[var(--c-line)] dark:bg-transparent sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Kicker>API reference</Kicker>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">Two channels live, one key</h2>
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <EndpointList title="WhatsApp API" icon={<WhatsAppIcon className="h-6 w-6" />} items={WHATSAPP} href="/docs/whatsapp/api-campaign" />
            <EndpointList title="Email API" icon={<Mail size={22} className="text-sky-600" />} items={EMAIL} href="/docs/email/send" />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Webhook, title: "Webhooks", body: "Real-time delivery, read and reply events to your endpoint.", href: "/docs/whatsapp/webhooks" },
              { icon: ShieldCheck, title: "Security", body: "API keys per project, plus an IP allowlist for email.", href: "/docs/email/ip-allowlist" },
              { icon: History, title: "Changelog", body: "What changed in each version of the API.", href: "/docs/changelog" },
            ].map((x) => (
              <Link key={x.href} href={x.href} className="group flex gap-4 rounded-3xl border border-gray-200 bg-white p-5 transition-colors hover:border-brand-200 dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-inset ring-brand-100 dark:bg-brand-900/30 dark:text-brand-300 dark:ring-brand-900">
                  <x.icon size={18} />
                </span>
                <span>
                  <span className="block font-semibold">{x.title}</span>
                  <span className="mt-0.5 block text-[0.86rem] text-ink-600 dark:text-[var(--c-muted)]">{x.body}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* email band */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest p-8 text-white sm:p-12">
          <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-dashed border-lime-300/20" />
          <div aria-hidden className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-dashed border-lime-300/25" />
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1fr] lg:items-center [&>*]:min-w-0">
            <div>
              <Kicker light>Email API</Kicker>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-[-0.03em] sm:text-[2.6rem]">
                300 free emails, <span className="text-lime-300">every single day</span>.
              </h2>
              <p className="mt-4 max-w-lg text-white/70">
                Every organisation gets 300 transactional emails a day, free forever, from your own verified domain. Beyond that it&apos;s ₹0.125 per email.
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {["DKIM, SPF and DMARC", "Delivery webhooks", "Bounce & complaint tracking", "Attachments", "Idempotency keys", "IP allowlist"].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-[0.92rem] text-white/85">
                    <Check size={15} className="text-lime-300" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/docs/email/send" className="group inline-flex items-center gap-2 rounded-full bg-lime-300 px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-lime-200">
                  Send your first email <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link href="/docs/email/domain-add" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-white/10">
                  <Globe size={15} /> Set up a domain
                </Link>
              </div>
            </div>
            <CodeBlock code={QUICK_EMAIL} lang="bash" filename="Send an email" showLineNumbers={false} className="border-white/15 bg-[#06231A] shadow-none" />
          </div>
        </div>
      </section>

      {/* steps */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <Kicker>Quickstart</Kicker>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">From zero to first message in three steps</h2>
        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { icon: KeyRound, title: "Get your API key", body: "Sign up free on the BigBrosAI dashboard and create a project API key.", href: DASHBOARD, cta: "Open dashboard" },
            { icon: Zap, title: "Make your first call", body: "Send a WhatsApp template or an email with one HTTP request.", href: "/docs/getting-started", cta: "Read the quickstart" },
            { icon: Webhook, title: "Listen for events", body: "Point a webhook at your server to get delivery, read and reply events.", href: "/docs/whatsapp/webhooks", cta: "Set up webhooks" },
          ].map((s, i) => (
            <li key={s.title} className="relative rounded-3xl border border-gray-200 bg-white p-6 dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
              <span className="font-display text-5xl font-bold text-brand-600/20 dark:text-brand-400/20">0{i + 1}</span>
              <span className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-xl bg-lime-200 text-forest">
                <s.icon size={18} />
              </span>
              <p className="mt-2 font-display text-lg font-bold tracking-tight">{s.title}</p>
              <p className="mt-1.5 text-[0.92rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">{s.body}</p>
              <a href={s.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:underline dark:text-brand-400">
                {s.cta} <ArrowRight size={14} />
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* footer */}
      <footer className="bg-forest text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Image src="/logo-black.png" alt="BigBrosAI" width={150} height={40} className="h-8 w-auto" />
            <p className="mt-4 text-sm leading-relaxed text-white/65">The WhatsApp Business API platform for teams that sell and support in chat.</p>
            <a
              href="https://wa.me/918279305027"
              target="_blank"
              rel="noopener"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 px-3 py-1.5 text-sm font-medium text-white/85 transition-colors hover:bg-white/10"
            >
              <WhatsAppIcon className="h-4 w-4" /> Chat with support
            </a>
          </div>
          {[
            { title: "Docs", links: [["Introduction", "/docs"], ["Getting started", "/docs/getting-started"], ["Authentication", "/docs/authentication"], ["Error codes", "/docs/errors"]] },
            { title: "APIs", links: [["WhatsApp API", "/docs/whatsapp/api-campaign"], ["Email API", "/docs/email/send"], ["Webhooks", "/docs/whatsapp/webhooks"], ["Changelog", "/docs/changelog"]] },
            { title: "BigBrosAI", links: [["Website", SITE], ["Pricing", `${SITE}/pricing`], ["Blog", `${SITE}/blog`], ["Dashboard", DASHBOARD]] },
          ].map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime-300">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-white/70 transition-colors hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-[0.8rem] text-white/50 sm:flex-row sm:justify-between sm:px-8">
            <span>© {new Date().getFullYear()} BIGBROS AI Pvt. Ltd.</span>
            <span className="inline-flex items-center gap-1.5">
              <BookOpen size={13} /> API v1 · support@bigbrosai.com
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
