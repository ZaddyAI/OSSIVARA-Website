import { FOOTER, SITE_META } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-dark-surface-container-lowest border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-xl py-gutter-xl flex flex-wrap items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-dark-on-surface tracking-widest uppercase">
            {FOOTER.brandName}
          </span>
          <span className="font-body text-body-md text-dark-on-surface-variant">
            {FOOTER.brandDesc}
          </span>
          <span className="font-label text-label-sm text-dark-on-surface-variant tabular-nums">
            {SITE_META.copyright}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          {FOOTER.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              className="group relative font-label text-label-md text-dark-on-surface-variant transition-colors duration-state-change hover:text-dark-primary"
            >
              {link.label}
              <span
                className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-dark-primary transition-transform duration-200 group-hover:scale-x-100"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
