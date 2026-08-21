export type IconKey =
  | "read"
  | "study"
  | "plus"
  | "learn"
  | "explore"
  | "store"
  | "account";

export function NavIcon({
  name,
  className = "h-[18px] w-[18px]",
  color = "currentColor",
}: {
  name: IconKey;
  className?: string;
  color?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (name) {
    case "read":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M12 6.5S9.8 4.8 4.8 4.8v13C9.8 17.8 12 19.5 12 19.5s2.2-1.7 7.2-1.7v-13C14.2 4.8 12 6.5 12 6.5z" />
          <path d="M12 6.5v13" />
        </svg>
      );
    case "study":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M12 3.5 2.8 8 12 12.5 21.2 8 12 3.5z" />
          <path d="M6.5 10.2v5c0 1.4 2.5 2.8 5.5 2.8s5.5-1.4 5.5-2.8v-5" />
          <path d="M21.2 8v5.5" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    case "learn":
      return (
        <svg {...common} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 9.5h6M7 13h10M7 16h5" />
        </svg>
      );
    case "explore":
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="m15.2 8.8-2 4.4-4.4 2 2-4.4 4.4-2z" />
        </svg>
      );
    case "store":
      return (
        <svg {...common} aria-hidden="true">
          <path d="M4 8h16l-1.2 11.2H5.2L4 8z" />
          <path d="M8.8 8V6.4a3.2 3.2 0 0 1 6.4 0V8" />
        </svg>
      );
    case "account":
      return (
        <svg {...common} aria-hidden="true">
          <circle cx="12" cy="9" r="3.4" />
          <path d="M5.2 19.4a7 7 0 0 1 13.6 0" />
          <circle cx="12" cy="12" r="9.2" />
        </svg>
      );
    default:
      return null;
  }
}
