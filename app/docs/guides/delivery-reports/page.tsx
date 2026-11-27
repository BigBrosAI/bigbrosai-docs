import type { Metadata } from "next";
import { GuidePage } from "@/components/docs/GuidePage";
import { guideBySlug } from "@/lib/platform-guides";

const guide = guideBySlug["delivery-reports"];

export const metadata: Metadata = { title: guide.title, description: guide.subtitle, alternates: { canonical: "/docs/guides/delivery-reports" } };

export default function Page() {
  return <GuidePage guide={guide} />;
}
