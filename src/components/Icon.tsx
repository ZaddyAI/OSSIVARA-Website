import type { ReactNode } from "react";

/**
 * Self-contained inline SVG icons (Material Symbols-style paths).
 * Replaces the Google Fonts ligature spans so icons never render as
 * raw text ("play_arrow", ...) when the font cannot load.
 */
const PATHS: Record<string, ReactNode> = {
  play_arrow: <path d="M8 5v14l11-7z" fill="currentColor" stroke="none" />,
  pause: <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none" />,
  skip_previous: (
    <>
      <path d="M6 5h2.5v14H6z" fill="currentColor" stroke="none" />
      <path d="M19 5v14L9.5 12z" fill="currentColor" stroke="none" />
    </>
  ),
  skip_next: (
    <>
      <path d="M5 5v14l9.5-7z" fill="currentColor" stroke="none" />
      <path d="M15.5 5H18v14h-2.5z" fill="currentColor" stroke="none" />
    </>
  ),
  volume_up: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
      <path d="M16 9.5a3.5 3.5 0 0 1 0 5" />
      <path d="M18.5 7a7 7 0 0 1 0 10" />
    </>
  ),
  volume_off: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" stroke="none" />
      <path d="M16 9l5 6M21 9l-5 6" />
    </>
  ),
  open_in_full: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  download: <path d="M12 4v10.5M7.5 10.5L12 15l4.5-4.5M4.5 19.5h15" />,
  content_copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  link: (
    <>
      <path d="M10.5 13.5a4 4 0 0 0 6 0l3-3a4 4 0 1 0-5.6-5.6l-1.5 1.5" />
      <path d="M13.5 10.5a4 4 0 0 0-6 0l-3 3a4 4 0 1 0 5.6 5.6l1.5-1.5" />
    </>
  ),
  arrow_forward: <path d="M4 12h15M14 6l6 6-6 6" />,
  arrow_outward: <path d="M7 17L17 7M9 7h8v8" />,
  arrow_upward: <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  radio_button_checked: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
    </>
  ),
  check_circle: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.6 12.4l2.3 2.3 4.4-5" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5.5" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <path d="M12 12l5.5-5.5" />
    </>
  ),
  power: (
    <>
      <path d="M6.7 6.7a8 8 0 1 0 10.6 0" />
      <path d="M12 3v8" />
    </>
  ),
  verified_user: (
    <>
      <path d="M12 3l7 2.6V11c0 4.8-3 7.8-7 9.4C8 18.8 5 15.8 5 11V5.6z" />
      <path d="M9 11.8l2.2 2.2 4-4.2" />
    </>
  ),
  replay: (
    <>
      <path d="M19 12a7 7 0 1 1-2-4.9" />
      <path d="M19 3.5V8h-4.5" />
    </>
  ),
  fact_check: (
    <>
      <rect x="5" y="4" width="14" height="16" rx="2" />
      <path d="M9 12.2l2.1 2.1 4.2-4.7" />
    </>
  ),
  tune: (
    <>
      <path d="M4 7h8M16 7h4M4 12h2.5M10.5 12H20M4 17h10M18 17h2" />
      <circle cx="14" cy="7" r="2" />
      <circle cx="8.5" cy="12" r="2" />
      <circle cx="16" cy="17" r="2" />
    </>
  ),
};

export default function Icon({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`inline-block shrink-0 align-middle ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] ?? PATHS.play_arrow}
    </svg>
  );
}
