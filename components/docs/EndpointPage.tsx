import { MethodBadge } from "@/components/ui/MethodBadge";
import { CodeBlock } from "./CodeBlock";
import { ApiTabs } from "./ApiTabs";
import { EndpointTable } from "./EndpointTable";
import { DocSection } from "./DocSection";
import type { ApiEndpoint } from "@/types";

export function EndpointPage({ endpoint: ep }: { endpoint: ApiEndpoint }) {
  if (!ep) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="dark:text-[var(--c-muted)] text-gray-500 text-sm">This page is not yet available.</p>
      </div>
    );
  }
  return (
    <div>
      {/* Title block */}
      <div className="mb-10">
        <p className="mb-4 inline-flex items-center gap-2 font-mono text-[11.5px] font-medium uppercase tracking-[0.2em] text-brand-700 dark:text-brand-400">
          <span className="h-px w-6 bg-brand-600/50" aria-hidden /> API reference
        </p>
        <h1 className="font-display text-[2.1rem] font-bold leading-[1.1] tracking-[-0.03em] text-ink dark:text-[var(--c-fg)] sm:text-[2.5rem]">{ep.title}</h1>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-ink-600 dark:text-[var(--c-muted)]">{ep.subtitle}</p>
        <div className="mt-6 flex items-center gap-3 overflow-x-auto rounded-2xl border border-gray-200 bg-white p-2 pr-4 shadow-float dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)] dark:shadow-none">
          <MethodBadge method={ep.method} size="lg" className="shrink-0" />
          <code className="whitespace-nowrap font-mono text-[0.85rem] text-ink dark:text-[var(--c-fg)]">
            <span className="text-ink-400 dark:text-[var(--c-faint)]">https://api.bigbrosai.com</span>
            {ep.endpoint}
          </code>
        </div>
        {ep.description && <p className="mt-6 text-[0.95rem] leading-[1.75] text-ink-600 dark:text-[var(--c-muted)]">{ep.description}</p>}
      </div>


      {ep.params && ep.params.length > 0 && (
        <DocSection title="Request Body Parameters">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
            <EndpointTable params={ep.params} />
          </div>
        </DocSection>
      )}

      {ep.queryParams && ep.queryParams.length > 0 && (
        <DocSection title="Query Parameters">
          <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-[var(--c-line)] dark:bg-[var(--c-subtle)]">
            <EndpointTable params={ep.queryParams} />
          </div>
        </DocSection>
      )}

      <DocSection title="Code Examples">
        <ApiTabs examples={ep.codeExamples} />
      </DocSection>

      <DocSection title="Response">
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-emerald-500 text-xs font-bold font-mono bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">200 Success</span>
            </div>
            <CodeBlock code={ep.successResponse} lang="json" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-orange-500 text-xs font-bold font-mono bg-orange-500/10 border border-orange-500/30 px-2 py-0.5 rounded-full">4xx Error</span>
            </div>
            <CodeBlock code={ep.errorResponse} lang="json" />
          </div>
        </div>
      </DocSection>
    </div>
  );
}
