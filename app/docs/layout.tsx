import { TopNav } from "@/components/layout/TopNav";
import { Sidebar } from "@/components/layout/Sidebar";
import { DocPager } from "@/components/layout/DocPager";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--c-page)] text-ink transition-colors dark:text-[var(--c-fg)]">
      <TopNav />
      <div className="relative mx-auto flex max-w-[1440px]">
        <div aria-hidden className="bg-mesh pointer-events-none absolute inset-x-0 top-0 h-80 opacity-70" />
        <Sidebar />
        <main className="doc-prose relative min-w-0 flex-1 px-5 pb-24 pt-10 sm:px-10 lg:px-14">
          <div className="mx-auto max-w-[52rem] animate-fade-in">
            {children}
            <DocPager />
          </div>
        </main>
      </div>
    </div>
  );
}
