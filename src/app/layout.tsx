import type { Metadata, Viewport } from "next";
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

const SITE_URL = "https://ossivara.gambhirpoudel.com.np";
const SITE_TITLE = "OSSIVARA — An Intelligent Universe of Visual Storytelling";
const SITE_DESCRIPTION =
  "A structured workspace for producing AI Shorts, AI Dramas and experimental AI video — script to finished cut, with modular skills you can train over time. Watch the first demo film and read the engine changelog.";

export const viewport: Viewport = {
  themeColor: "#0e1416",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | OSSIVARA",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "OSSIVARA",
    "AI video",
    "AI Shorts",
    "AI Drama",
    "visual storytelling",
    "Remotion",
    "video production pipeline",
    "The Little Star That Couldn't Shine",
  ],
  authors: [{ name: "OSSIVARA" }],
  creator: "OSSIVARA",
  publisher: "OSSIVARA",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "OSSIVARA",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "The Little Star That Couldn't Shine — the first OSSIVARA demo film",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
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
      <body className={`${ubuntu.className} bg-dark-surface text-dark-on-surface antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
