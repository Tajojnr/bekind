// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { cookies } from "next/headers";
import { Inter, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/language-context";
import { MrAjWelcomeModal } from "@/components/shared/mr-aj-welcome-modal";

// latin-ext is required: Hausa uses ɓ ɗ ƙ ƴ
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
  display: "swap",
});

const siteTitle = "Be-Kind English Academy | Learn English from Scratch";
const siteDescription =
  "Build confident English communication from the alphabet up with Be-Kind English Academy's 3-month foundation programme.";
const siteUrl = "https://bekindacademy.com";

export const viewport: Viewport = {
  themeColor: "#0a0d12",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Be-Kind English Academy",
  },
  description: siteDescription,
  applicationName: "Be-Kind English Academy",
  authors: [{ name: "Be-Kind English Academy", url: siteUrl }],
  creator: "Be-Kind English Academy",
  publisher: "Be-Kind English Academy",
  keywords: [
    "Be-Kind English Academy",
    "Learn English from scratch",
    "English foundation programme",
    "Spoken English",
    "English phonics",
    "English communication",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Be-Kind English Academy",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "Be-Kind English Academy — Learn. Speak. Communicate.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.json",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Read the visitor's saved language so the server renders it directly (no wrong-language flash)
  const store = await cookies();
  const saved = store.get("aj_language")?.value;
  const language = saved === "en" || saved === "ha" ? saved : "ha";
  const hasChosen = store.get("aj_has_chosen_lang")?.value === "true";

  return (
    <html lang={language} className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen antialiased bg-[#0a0d12] text-slate-100 selection:bg-amber-500/30 selection:text-amber-200">
        <LanguageProvider initialLanguage={language} initialHasChosen={hasChosen}>
          {/* Mounted once here */}
          <MrAjWelcomeModal />
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}