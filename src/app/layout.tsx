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

const siteTitle = "AJ Academy | Learn English & Hausa with Mr. AJ";
const siteDescription =
  "Learn fluent English with clear Hausa explanations, or master conversational Hausa from scratch with Adam Jeta (Mr. AJ). Interactive lessons, live clinics, and level quizzes.";
const siteUrl = "https://ajacademy.ng"; // Replace with your production or Vercel URL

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
    template: "%s | AJ Academy",
  },
  description: siteDescription,
  applicationName: "AJ Academy",
  authors: [{ name: "Adam Jeta (Mr. AJ)", url: siteUrl }],
  creator: "Adam Jeta",
  publisher: "AJ Academy",
  keywords: [
    "Learn English with Hausa",
    "Koyi Turanci da Hausa",
    "Learn Hausa Online",
    "Mr AJ English Academy",
    "Adam Jeta",
    "Spoken English Nigeria",
    "Hausa Language Course",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "AJ Academy",
    locale: "en_NG",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "AJ Academy — Learn English and Hausa with Mr. AJ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
    creator: "@ajacademy",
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