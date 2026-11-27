import type { Metadata } from "next";
import { KeyRound } from "lucide-react";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { DocSection, DocCallout } from "@/components/docs/DocSection";

export const metadata: Metadata = { title: "Authentication" };

export default function AuthPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-[color-mix(in_srgb,var(--c-accent)_10%,transparent)]"><KeyRound size={20} className="text-[var(--c-code)]" /></div>
          <h1 className="text-2xl font-bold text-[var(--c-fg)]">Authentication</h1>
        </div>
        <p className="text-[var(--c-faint)]">Authenticate every request with your project API key</p>
      </div>

      <p className="text-[var(--c-muted)] leading-relaxed mb-8">
        All public API endpoints authenticate via the{" "}
        <code className="text-[var(--c-code)] bg-[var(--c-subtle)] px-1.5 py-0.5 rounded text-xs border border-[var(--c-line)] font-mono">bigbrosai-api-key</code>{" "}
        request header. There is no OAuth or JWT required for client integrations.
      </p>

      <DocCallout type="danger" title="Keep your key secret">
        Never expose your API key in client-side code, public repositories, or logs. Always load it from an environment variable on your server.
      </DocCallout>

      <DocSection title="Header Format">
        <CodeBlock code={"bigbrosai-api-key: live_YOUR_API_KEY"} lang="bash" showLineNumbers={false} />
      </DocSection>

      <DocSection title="Example Request">
        <CodeBlock code={`curl -X POST https://api.bigbrosai.com/api/v1/email/send \\
  -H "bigbrosai-api-key: live_YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "from": "hello@yourdomain.com", "to": "user@example.com", "subject": "Hi" }'`} lang="bash" />
      </DocSection>

      <DocSection title="API Key Types">
        <div className="overflow-x-auto border border-[var(--c-line)] rounded-lg">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--c-line)]">
                {["Prefix", "Environment", "Behaviour"].map(h => (
                  <th key={h} className="px-3 py-2.5 text-left text-[0.7rem] font-semibold text-[var(--c-muted)] uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ["live_", "Production", "Real message delivery, charges apply"],
              ].map(([prefix, env, behaviour], i) => (
                <tr key={i} className="border-b border-[var(--c-subtle)] last:border-0">
                  <td className="px-3 py-2.5 font-mono text-[var(--c-code)] text-sm">{prefix}</td>
                  <td className="px-3 py-2.5 text-[var(--c-muted)] text-sm">{env}</td>
                  <td className="px-3 py-2.5 text-[var(--c-muted)] text-sm">{behaviour}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection title="Generating a Key">
        <p className="text-[var(--c-muted)] text-sm leading-relaxed">
          Go to <span className="text-[var(--c-fg-soft)]">dashboard.bigbrosai.com</span> → your project → <span className="text-[var(--c-fg-soft)]">Settings → API Keys → Generate New Key</span>.
          Copy it immediately — it will not be shown again.
        </p>
      </DocSection>

      <DocSection title="Revoking a Key">
        <p className="text-[var(--c-muted)] text-sm leading-relaxed">
          If a key is compromised, revoke it from the dashboard immediately. Any request using a revoked key will receive a{" "}
          <code className="text-[var(--c-code)]">401 Unauthorized</code> response.
        </p>
      </DocSection>
    </div>
  );
}
