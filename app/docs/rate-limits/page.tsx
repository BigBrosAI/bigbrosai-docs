import type { Metadata } from "next";
import { Gauge } from "lucide-react";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { DocSection, DocCallout } from "@/components/docs/DocSection";

export const metadata: Metadata = { title: "Rate Limits" };

export default function RateLimitsPage() {
  const plans = [
    ["Starter",    "60",     "5",       "1,000"],
    ["Growth",     "300",    "25",      "10,000"],
    ["Business",   "1,000",  "100",     "50,000"],
    ["Enterprise", "Custom", "Unlimited","Unlimited"],
  ];
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-[color-mix(in_srgb,var(--c-accent)_10%,transparent)]"><Gauge size={20} className="text-[var(--c-code)]" /></div>
          <h1 className="text-2xl font-bold text-[var(--c-fg)]">Rate Limits</h1>
        </div>
        <p className="text-[var(--c-faint)]">Understand API usage limits and quotas</p>
      </div>
      <p className="text-[var(--c-muted)] leading-relaxed mb-8">
        Rate limits protect platform stability and ensure fair usage. Limits vary by plan and endpoint type.
        When you exceed a rate limit, the API returns a <code className="text-[var(--c-code)] bg-[var(--c-subtle)] px-1 rounded text-xs font-mono border border-[var(--c-line)]">429 Too Many Requests</code> response.
      </p>
      <DocSection title="Plan Limits">
        <div className="overflow-x-auto border border-[var(--c-line)] rounded-lg">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--c-line)]">
                {["Plan", "Messages / min", "Campaigns / day", "API Calls / hour"].map(h => (
                  <th key={h} className="px-3 py-2.5 text-left text-[0.7rem] font-semibold text-[var(--c-muted)] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plans.map((row, i) => (
                <tr key={i} className="border-b border-[var(--c-subtle)]">
                  {row.map((cell, j) => (
                    <td key={j} className={`px-3 py-2.5 text-sm ${j === 0 ? "font-semibold text-[var(--c-fg)]" : "text-[var(--c-muted)]"}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>
      <DocSection title="Rate Limit Headers">
        <p className="text-[var(--c-muted)] text-sm mb-3 leading-relaxed">Every response includes headers to help you track your current usage:</p>
        <CodeBlock code={`X-RateLimit-Limit: 300
X-RateLimit-Remaining: 247
X-RateLimit-Reset: 1709982600
Retry-After: 37`} lang="bash" />
      </DocSection>
      <DocSection title="Handling 429 Errors">
        <DocCallout type="warning" title="Exponential Backoff">
          When you receive a 429, wait for the number of seconds in the <code className="font-mono text-xs">Retry-After</code> header before retrying. Use exponential backoff for repeated failures.
        </DocCallout>
      </DocSection>
    </div>
  );
}
