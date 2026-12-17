import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { FooterSection } from "@/components/sections/FooterSection";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body antialiased">
      <Header />
      <main className="flex-1 flex items-center justify-center px-gutter-md sm:px-gutter-xl py-section">
        <div className="max-w-lg w-full text-center flex flex-col items-center gap-gutter-md">
          <span className="font-label text-label-md text-dark-primary uppercase tracking-widest">
            ERROR 404
          </span>
          <h1 className="font-display text-display-md text-dark-on-surface tracking-tight">
            Page not found
          </h1>
          <p className="font-body text-body-lg text-dark-on-surface-variant">
            The page or asset you requested does not exist in OSSIVARA V2.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider hover:bg-dark-primary-container transition-colors duration-state-change"
            >
              Back to Home
            </Link>
            <Link
              href="/docs"
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface rounded-xs font-headline text-label-lg uppercase tracking-wider hover:border-dark-primary hover:text-dark-primary transition-colors duration-state-change"
            >
              View Docs
            </Link>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
