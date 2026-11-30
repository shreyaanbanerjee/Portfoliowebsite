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
  title: "Shreyaan Banerjee — Software Engineer",
  description:
    "Software Engineer specializing in Backend Systems, Applied AI & Performance. B.Tech CSE (Honors in Applied AI) at IIIT Pune. Tarana Wireless SDET Intern, Noventiq AWS Cloud Intern. Smart India Hackathon Winner.",
  keywords: [
    "Shreyaan Banerjee",
    "Software Engineer",
    "Backend Engineer",
    "Distributed Systems",
    "Applied AI",
    "Quant Developer",
    "IIIT Pune",
    "Tarana Wireless",
    "Spring Boot",
    "FastAPI",
    "Java 21",
    "Python",
    "C++",
  ],
  authors: [{ name: "Shreyaan Banerjee" }],
  creator: "Shreyaan Banerjee",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shreyaanbanerjee.dev",
    title: "Shreyaan Banerjee — Software Engineer",
    description:
      "Backend Systems, Applied AI & Performance. B.Tech CSE at IIIT Pune. Smart India Hackathon Winner.",
    siteName: "Shreyaan Banerjee Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shreyaan Banerjee — Software Engineer",
    description: "Backend Systems, Applied AI & Performance Portfolio.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-[var(--canvas-bg)] text-[var(--canvas-text)] transition-colors duration-150`}
      >
        {children}
      </body>
    </html>
  );
}
