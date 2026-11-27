import { cn } from "@/lib/utils";

/*
 * Brand logos from simple-icons (same source and version as bigbrosai.com), rendered
 * as a CSS mask so the colour can be set per use.
 */
const CDN = "https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons";

export const BRAND_COLORS = {
  whatsapp: "#25D366",
  gmail: "#EA4335",
  instagram: "#E4405F",
  android: "#34A853",
  meta: "#0467DF",
  shopify: "#7AB55C",
  woocommerce: "#96588A",
  googlesheets: "#34A853",
  razorpay: "#0C2451",
  nodedotjs: "#5FA04E",
  python: "#3776AB",
  php: "#777BB4",
  go: "#00ADD8",
  openjdk: "#E76F00",
  curl: "#073551",
} as const;

export type BrandSlug = keyof typeof BRAND_COLORS;

export function BrandIcon({ slug, className, color, title }: { slug: BrandSlug; className?: string; color?: string; title?: string }) {
  const url = `url(${CDN}/${slug}.svg)`;
  return (
    <span
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn("inline-block h-4 w-4 shrink-0", className)}
      style={{ backgroundColor: color ?? BRAND_COLORS[slug], WebkitMask: `${url} center / contain no-repeat`, mask: `${url} center / contain no-repeat` }}
    />
  );
}

export const WhatsAppIcon = ({ className, color }: { className?: string; color?: string }) => <BrandIcon slug="whatsapp" className={className} color={color} />;
