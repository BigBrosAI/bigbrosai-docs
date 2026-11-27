"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  code: string;
  lang?: string;
  filename?: string;
  showLineNumbers?: boolean;
  className?: string;
}

// Token types for safe, non-regex-chained highlighting
type Token = { type: "keyword" | "string" | "comment" | "number" | "key" | "value-str" | "value-bool" | "value-num" | "plain"; text: string };

function tokenizeCode(code: string, lang: string): Token[][] {
  const lines = code.split("\n");
  return lines.map(line => tokenizeLine(line, lang));
}

function tokenizeLine(line: string, lang: string): Token[] {
  if (lang === "json") return tokenizeJsonLine(line);
  return tokenizeGenericLine(line, lang);
}

function escHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

// JSON tokenizer: handles "key": value pairs safely
function tokenizeJsonLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const len = line.length;

  while (i < len) {
    // Whitespace
    if (/\s/.test(line[i])) {
      let ws = "";
      while (i < len && /\s/.test(line[i])) ws += line[i++];
      tokens.push({ type: "plain", text: ws });
      continue;
    }
    // JSON key: "key":
    if (line[i] === '"') {
      let str = '"';
      i++;
      while (i < len && line[i] !== '"') {
        if (line[i] === '\\') { str += line[i++]; }
        str += line[i++];
      }
      str += '"';
      i++;
      // Check if followed by colon (it's a key)
      let ws = "";
      while (i < len && line[i] === " ") { ws += line[i++]; }
      if (i < len && line[i] === ":") {
        tokens.push({ type: "key", text: str });
        tokens.push({ type: "plain", text: ws + ":" });
        i++;
        continue;
      } else {
        // It's a string value
        tokens.push({ type: "value-str", text: str + ws });
        continue;
      }
    }
    // true / false / null
    if (line.slice(i, i+4) === "true")  { tokens.push({ type: "value-bool", text: "true"  }); i += 4; continue; }
    if (line.slice(i, i+5) === "false") { tokens.push({ type: "value-bool", text: "false" }); i += 5; continue; }
    if (line.slice(i, i+4) === "null")  { tokens.push({ type: "value-bool", text: "null"  }); i += 4; continue; }
    // Numbers
    if (/[-\d]/.test(line[i]) && (tokens.length === 0 || tokens[tokens.length-1].text.endsWith(":"))) {
      let num = "";
      while (i < len && /[-\d.eE+]/.test(line[i])) num += line[i++];
      tokens.push({ type: "value-num", text: num });
      continue;
    }
    // Everything else (brackets, commas, etc.)
    tokens.push({ type: "plain", text: line[i++] });
  }
  return tokens;
}

const KEYWORDS: Record<string, string[]> = {
  javascript: ["const","let","var","import","from","export","default","await","async","return","function","class","new","if","else","for","while","do","switch","case","break","typeof","instanceof","void","null","undefined","true","false","of","in","try","catch","finally","throw"],
  typescript: ["const","let","var","import","from","export","default","await","async","return","function","class","new","if","else","for","while","do","switch","case","break","typeof","instanceof","void","null","undefined","true","false","of","in","try","catch","finally","throw","interface","type","enum","extends","implements","declare","namespace","as","keyof","readonly","any","string","number","boolean","never","unknown","object"],
  python: ["def","import","from","return","class","if","elif","else","for","while","with","as","in","is","not","and","or","pass","break","continue","try","except","finally","raise","lambda","True","False","None","print","self","async","await","yield"],
  java: ["public","private","protected","static","final","class","interface","extends","implements","new","return","void","int","String","boolean","if","else","for","while","do","try","catch","finally","throw","throws","import","package","this","super","null","true","false"],
  php: ["echo","print","function","class","extends","implements","new","return","if","else","elseif","for","foreach","while","do","try","catch","finally","throw","namespace","use","require","include","true","false","null","public","private","protected","static","abstract","interface"],
  go: ["package","import","func","var","const","type","struct","interface","map","chan","go","defer","select","case","return","if","else","for","range","break","continue","switch","fallthrough","goto","nil","true","false","iota","new","make","len","cap","append","copy","close","delete","panic","recover"],
  bash: ["curl","export","echo","cd","ls","mkdir","npm","pip","node","python","git","sudo"],
};

function tokenizeGenericLine(line: string, lang: string): Token[] {
  const tokens: Token[] = [];
  const kws = new Set(KEYWORDS[lang] ?? KEYWORDS.javascript);
  let i = 0;
  const len = line.length;

  // Check for full-line comment
  const trimmed = line.trimStart();
  if (trimmed.startsWith("#") || trimmed.startsWith("//")) {
    return [{ type: "comment", text: line }];
  }

  while (i < len) {
    // Inline comment
    if (line[i] === "/" && line[i+1] === "/") {
      tokens.push({ type: "comment", text: line.slice(i) });
      break;
    }
    if (line[i] === "#") {
      tokens.push({ type: "comment", text: line.slice(i) });
      break;
    }
    // String literals: single, double, backtick
    if (line[i] === '"' || line[i] === "'" || line[i] === "`") {
      const quote = line[i];
      let str = quote;
      i++;
      while (i < len && line[i] !== quote) {
        if (line[i] === "\\") { str += line[i++]; if (i < len) str += line[i++]; continue; }
        str += line[i++];
      }
      str += quote;
      i++;
      tokens.push({ type: "string", text: str });
      continue;
    }
    // Word / keyword / boolean / null
    if (/[a-zA-Z_$]/.test(line[i])) {
      let word = "";
      while (i < len && /[\w$]/.test(line[i])) word += line[i++];
      if (kws.has(word)) tokens.push({ type: "keyword", text: word });
      else if (word === "true" || word === "false" || word === "null" || word === "nil" || word === "None" || word === "True" || word === "False") tokens.push({ type: "value-bool", text: word });
      else tokens.push({ type: "plain", text: word });
      continue;
    }
    // Numbers
    if (/\d/.test(line[i])) {
      let num = "";
      while (i < len && /[\d.xXa-fA-F]/.test(line[i])) num += line[i++];
      tokens.push({ type: "number", text: num });
      continue;
    }
    // Everything else
    tokens.push({ type: "plain", text: line[i++] });
  }
  return tokens;
}

// Syntax colours tuned for the forest-green code panel used across BigBrosAI.
const COLORS: Record<string, string> = {
  keyword:    "#BEF264",
  string:     "#86EFAC",
  comment:    "#6B8F7E",
  number:     "#FDBA74",
  key:        "#7DD3FC",
  "value-str":"#86EFAC",
  "value-bool":"#FDBA74",
  "value-num": "#FDBA74",
  plain:      "#E8F1EC",
};

function renderTokens(lines: Token[][]): string {
  return lines.map(lineTokens =>
    lineTokens.map(t => {
      const color = COLORS[t.type] ?? COLORS.plain;
      const escaped = escHtml(t.text);
      if (t.type === "plain") return escaped;
      return `<span style="color:${color}">${escaped}</span>`;
    }).join("")
  ).join("\n");
}

export function CodeBlock({ code, lang = "bash", filename, showLineNumbers = true, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  const tokenLines = tokenizeCode(code, lang);
  const highlighted = renderTokens(tokenLines);
  const rawLines = code.split("\n");

  return (
    <div className={cn(
      "relative overflow-hidden rounded-2xl border border-[#173A2D] bg-[#0B2E23] shadow-[0_20px_40px_-24px_rgba(11,46,35,0.55)]",
      className
    )}>
      {/* Header */}
      <div className={cn(
        "flex items-center justify-between border-b border-white/10 bg-[#0F3A2C] px-4 py-2"
      )}>
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          {filename
            ? <span className="font-mono text-xs text-white/60">{filename}</span>
            : <span className="font-mono text-[0.68rem] uppercase tracking-widest text-[#BEF264]/70">{lang}</span>
          }
        </div>
        <button onClick={handleCopy} className={cn(
          "flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-mono transition-all duration-200 border",
          copied
            ? "border-[#BEF264]/40 bg-[#BEF264]/15 text-[#BEF264]"
            : "border-white/15 bg-white/5 text-white/60 hover:text-white"
        )}>
          {copied ? <><Check size={11} /> Copied</> : <><Copy size={11} /> Copy</>}
        </button>
      </div>

      {/* Code */}
      <pre className={cn(
        "m-0 overflow-x-auto p-4 font-mono text-[0.8rem] leading-relaxed text-[#E8F1EC]"
      )}>
        {showLineNumbers ? (
          <table className="w-full border-collapse" style={{ borderSpacing: 0 }}>
            <tbody>
              {rawLines.map((_, i) => (
                <tr key={i}>
                  <td className={cn(
                    "select-none pr-4 pt-0.5 text-right align-top text-[0.72rem] text-white/25"
                  )} style={{ width: "2rem", minWidth: "2rem" }}>
                    {i + 1}
                  </td>
                  <td
                    dangerouslySetInnerHTML={{ __html: highlighted.split("\n")[i] || "&nbsp;" }}
                    style={{ whiteSpace: "pre" }}
                  />
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <code dangerouslySetInnerHTML={{ __html: highlighted }} style={{ whiteSpace: "pre" }} />
        )}
      </pre>
    </div>
  );
}
