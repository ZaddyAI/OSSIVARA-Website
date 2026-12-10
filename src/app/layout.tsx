import type { Metadata } from "next";
import { Archivo_Black, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-src",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans-src",
});

const mono = JetBrains_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono-src",
});

export const metadata: Metadata = {
  title: "OSSIVARA — An Intelligent Universe of Visual Storytelling",
  description:
    "A script-to-video engine for AI Shorts and Dramas: 13 trainable skills, 4 pipelines, pluggable AI providers and a preview-gated render path. Drop a script, get a film.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="bg-void font-sans text-white antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
