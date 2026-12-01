import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shreyaan Banerjee",
  description:
    "Final-year CS student at IIIT Pune building backend systems, distributed tooling, and practical AI applications.",
  authors: [{ name: "Shreyaan Banerjee" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://main.dlt363ihk8ujd.amplifyapp.com",
    title: "Shreyaan Banerjee",
    description:
      "Backend systems, distributed tooling, and applied AI. B.Tech CSE at IIIT Pune.",
    siteName: "Shreyaan Banerjee",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-[var(--bg)] text-[var(--fg)]`}
      >
        {children}
      </body>
    </html>
  );
}
