import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono, Ubuntu } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["500", "600", "700"],
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  display: "swap",
  weight: ["400", "700"],
});

const ubuntu = Ubuntu({
  subsets: ["latin"],
  variable: "--font-ubuntu",
  display: "swap",
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "OSSIVARA — An Intelligent Universe of Visual Storytelling",
  description:
    "A structured workspace for producing AI Shorts, AI Dramas and experimental AI video — script to finished cut, with modular skills you can train over time.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${spaceMono.variable} ${ubuntu.variable} dark scroll-smooth`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=block"
          rel="stylesheet"
        />
      </head>
      <body className={`${ubuntu.className} bg-dark-surface text-dark-on-surface antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
