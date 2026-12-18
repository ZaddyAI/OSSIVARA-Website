import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { Header } from "@/components/layout/Header";
import { FooterSection } from "@/components/sections/FooterSection";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface font-body antialiased">
      <Header />
      <main className="flex-1 flex items-center justify-center px-gutter-md sm:px-gutter-xl py-section">
        <div className="max-w-lg w-full text-center flex flex-col items-center gap-gutter-md">
          <span className="animate-fade-up font-label text-label-md text-dark-primary uppercase tracking-widest">
            ERROR 404
          </span>
          <h1
            className="animate-fade-up font-display text-display-md text-dark-on-surface tracking-tight [animation-delay:80ms]"
          >
            Page <span className="text-gradient-primary">not found</span>
          </h1>
          <p className="animate-fade-up font-body text-body-lg text-dark-on-surface-variant [animation-delay:160ms]">
            The page or asset you requested does not exist in OSSIVARA V2.
          </p>
          <div className="animate-fade-up flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm [animation-delay:240ms]">
            <Link
              href="/"
              className="group btn-sheen inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-dark-primary text-dark-on-primary rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-300 ease-out hover:bg-dark-primary-container hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-14px_rgba(76,214,251,0.75)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              Back to Home
              <Icon
                name="arrow_forward"
                size="small"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/docs"
              className="group btn-sheen inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm bg-dark-surface-container border border-dark-outline-variant text-dark-on-surface rounded-xs font-headline text-label-lg uppercase tracking-wider transition-all duration-300 ease-out hover:border-dark-primary hover:text-dark-primary hover:-translate-y-0.5 hover:shadow-[0_14px_38px_-16px_rgba(76,214,251,0.55)] active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-dark-primary"
            >
              View Docs
              <Icon
                name="arrow_forward"
                size="small"
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
