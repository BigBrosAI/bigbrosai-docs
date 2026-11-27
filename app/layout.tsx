import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["500", "600", "700", "800"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap", weight: ["400", "500", "700"] });

const description =
  "Developer documentation for the BigBrosAI API: WhatsApp Business API, templates, campaigns, contacts, webhooks and the transactional Email API, with code samples in cURL, Node.js, Python, Java, PHP and Go.";

export const metadata: Metadata = {
  metadataBase: new URL("https://docs.bigbrosai.com"),
  title: { default: "BigBrosAI Docs — WhatsApp & Email API Reference", template: "%s | BigBrosAI Docs" },
  description,
  applicationName: "BigBrosAI Docs",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "BigBrosAI Docs",
    url: "/",
    title: "BigBrosAI Docs — WhatsApp & Email API Reference",
    description,
    images: [{ url: "https://www.bigbrosai.com/og-image.png", width: 1200, height: 630, alt: "BigBrosAI" }],
  },
  twitter: { card: "summary_large_image", site: "@bigbrosai", images: ["https://www.bigbrosai.com/og-image.png"] },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/favicon.png", shortcut: "/favicon.png", apple: "/favicon.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7FAF8" },
    { media: "(prefers-color-scheme: dark)", color: "#07140F" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
