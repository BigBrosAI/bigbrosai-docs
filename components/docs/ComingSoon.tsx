import { Construction } from "lucide-react";

export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
      <div className="p-3 rounded-xl bg-[color-mix(in_srgb,var(--c-accent)_10%,transparent)] border border-[color-mix(in_srgb,var(--c-accent)_20%,transparent)]">
        <Construction size={28} className="text-[var(--c-code)]" />
      </div>
      <h2 className="text-xl font-bold dark:text-[var(--c-fg)] text-gray-800">{title}</h2>
      <p className="dark:text-[var(--c-muted)] text-gray-500 text-sm max-w-sm leading-relaxed">
        This section is coming soon. Check back shortly or refer to the{" "}
        <a href="/docs/whatsapp/api-campaign" className="text-[var(--c-code)] hover:underline">WhatsApp</a>{" "}
        and{" "}
        <a href="/docs/email/send" className="text-[var(--c-code)] hover:underline">Email</a>{" "}
        docs for currently available endpoints.
      </p>
    </div>
  );
}
