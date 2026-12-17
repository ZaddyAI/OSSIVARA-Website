export default function Icon({ name, size = "medium", fill = false, className = "" }: { name: string; size?: "small" | "medium" | "large" | "extra" | "base"; fill?: boolean; className?: string }) {
  const sizeClass = size === "small" ? "text-base" : size === "medium" ? "text-lg" : size === "large" ? "text-2xl" : size === "extra" ? "text-4xl" : "text-xl";
  return (
    <span
      className={`material-symbols-outlined ${sizeClass} ${className}`}
      aria-hidden="true"
      style={fill ? { fontVariationSettings: "'FILL' 1" } : undefined}
    >
      {name}
    </span>
  );
}
