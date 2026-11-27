import type { Metadata } from "next";
import { Link as LinkIcon } from "lucide-react";
import { CodeBlock } from "@/components/docs/CodeBlock";
import { DocSection, DocCallout } from "@/components/docs/DocSection";
import Link from "next/link";

export const metadata: Metadata = { title: "Webhook Setup" };

export default function WebhookSetupPage() {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 rounded-lg bg-[color-mix(in_srgb,var(--c-accent)_10%,transparent)]"><LinkIcon size={20} className="text-[var(--c-code)]" /></div>
          <h1 className="text-2xl font-bold text-[var(--c-fg)]">Webhook Setup</h1>
        </div>
        <p className="text-[var(--c-faint)]">Configure endpoints to receive real-time event notifications</p>
      </div>

      <DocSection title="WhatsApp Webhooks">
        <p className="text-[var(--c-muted)] text-sm leading-relaxed mb-3">
          WhatsApp webhooks are configured directly in your Meta App settings. Meta sends events to your registered URL.
          See the <Link href="/docs/whatsapp/webhooks" className="text-[var(--c-code)] hover:underline">WhatsApp Webhooks</Link> page for setup details.
        </p>
      </DocSection>

      <DocSection title="Email Webhooks">
        <p className="text-[var(--c-muted)] text-sm leading-relaxed mb-3">
          Register your callback URL using the Email Webhook Config endpoint. A signing secret is returned — use it to verify incoming payloads.
        </p>
        <CodeBlock lang="bash" code={`curl -X POST https://api.bigbrosai.com/api/v1/email/webhook/config \\
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \\
  -H "x-org-id: YOUR_ORG_ID" \\
  -H "Content-Type: application/json" \\
  -d '{
    "projectId": "YOUR_PROJECT_ID",
    "domain": "yourdomain.com",
    "callbackUrl": "https://yourapp.com/webhooks/email",
    "events": [
      "send.recipient.accepted",
      "send.recipient.bounced",
      "send.recipient.complained",
      "send.recipient.deferred",
      "send.recipient.failed",
      "send.recipient.suppressed"
    ]
  }'`} />
        <p className="text-[var(--c-muted)] text-sm mt-3 leading-relaxed">
          The response includes a <code className="text-[var(--c-code)] bg-[var(--c-subtle)] px-1 rounded text-xs font-mono border border-[var(--c-line)]">secret</code> — store it securely.
          It is shown only once and used to verify the <code className="text-[var(--c-code)] bg-[var(--c-subtle)] px-1 rounded text-xs font-mono border border-[var(--c-line)]">X-Bigbrosai-Signature</code> header on incoming events.
        </p>
      </DocSection>

      <DocCallout type="warning" title="HTTPS Required">
        Webhook endpoints must use HTTPS. HTTP endpoints are rejected.
      </DocCallout>
    </div>
  );
}
