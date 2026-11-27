"use client";

import { useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";
import { CodeBlock } from "./CodeBlock";
import { CODE_TABS, CODE_TAB_LABELS, CODE_TAB_LANG } from "@/lib/nav";
import type { CodeLanguage } from "@/types";

interface ApiTabsProps {
  examples: Partial<Record<CodeLanguage, string>>;
  className?: string;
}

export function ApiTabs({ examples, className }: ApiTabsProps) {
  const available = CODE_TABS.filter((t) => examples[t]);
  const [active, setActive] = useState<CodeLanguage>(available[0] ?? "curl");

  if (available.length === 0) return null;

  const icons: Record<string, React.ReactNode> = {
    curl: <BrandIcon slug="curl" color="#BEF264" className="h-3.5 w-3.5" />,
    nodejs: <BrandIcon slug="nodedotjs" className="h-3.5 w-3.5" />,
    python: <BrandIcon slug="python" color="#7DD3FC" className="h-3.5 w-3.5" />,
    java: <BrandIcon slug="openjdk" color="#FDBA74" className="h-3.5 w-3.5" />,
    php: <BrandIcon slug="php" color="#C4B5FD" className="h-3.5 w-3.5" />,
    go: <BrandIcon slug="go" className="h-3.5 w-3.5" />,
  };

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-[#173A2D] bg-[#0B2E23] shadow-[0_20px_40px_-24px_rgba(11,46,35,0.55)]", className)}>
      {/* Tab bar */}
      <div className="flex overflow-x-auto border-b border-white/10 bg-[#0F3A2C] px-2">
        {available.map((tab) => (
          <button key={tab} onClick={() => setActive(tab)}
            className={cn("flex items-center gap-1.5 whitespace-nowrap border-b-2 px-3.5 py-2.5 font-mono text-xs transition-colors duration-150",
              active === tab
                ? "border-[#BEF264] text-white"
                : "border-transparent text-white/50 hover:text-white/80"
            )}>
            {icons[tab]} {CODE_TAB_LABELS[tab]}
          </button>
        ))}
      </div>
      <CodeBlock code={examples[active] ?? ""} lang={CODE_TAB_LANG[active]} className="rounded-none border-0 shadow-none" />
    </div>
  );
}
