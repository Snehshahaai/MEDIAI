import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { AuthSessionProvider } from "@/components/shared/auth-session-provider";
import { SpeedInsights } from "@vercel/speed-insights/next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "MedLearn 2.0 — Interactive MBBS Second-Year Learning Ecosystem",
    template: "%s | MedLearn 2.0",
  },
  description:
    "Learn. Understand. Practise. Evaluate. A free, IMP-first interactive medical education platform for MBBS Second-Year Pathology, Pharmacology, and Microbiology.",
  keywords: [
    "MBBS Second Year",
    "Pathology",
    "Pharmacology",
    "Microbiology",
    "Medical Education India",
    "MedLearn 2.0",
    "IMP Topics",
  ],
  openGraph: {
    title: "MedLearn 2.0 — Interactive MBBS Learning Ecosystem",
    description:
      "Master Pathology, Pharmacology, and Microbiology with 3D interactive viewers, virtual labs, clinical cases, and grounded AI tutoring.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#050811" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${playfair.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased overflow-x-hidden">
        <AuthSessionProvider>
          <ThemeProvider>{children}</ThemeProvider>
        </AuthSessionProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
