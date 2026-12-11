export default function Logo({ variant }: { variant: "rail" | "header" }) {
  if (variant === "rail") {
    return (
      <a
        href="#hero"
        className="flex flex-col items-center gap-gutter-xs group"
        aria-label="OSSIVARA Home"
      >
        <div
          className="w-9 h-9 bg-dark-primary text-dark-on-primary rounded-xs flex items-center justify-center"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="8" height="8" fill="currentColor" />
            <rect x="13" y="3" width="8" height="8" fill="currentColor" opacity="0.45" />
            <rect x="3" y="13" width="8" height="8" fill="currentColor" opacity="0.45" />
            <rect x="13" y="13" width="8" height="8" fill="currentColor" />
          </svg>
        </div>
        <span className="font-label text-label-sm text-dark-on-surface-variant tracking-widest">OSV</span>
      </a>
    );
  }
  return (
    <span
      className="font-headline text-title-md text-dark-on-surface tracking-widest uppercase"
    >
      OSSIVARA
    </span>
  );
}
