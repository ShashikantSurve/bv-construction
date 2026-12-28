import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function Logo({ variant = "dark", compact = false }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-brand rounded-md"
      aria-label="BV Construction - Home"
    >
      {/* Distinctive Geometric BV Monogram */}
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-md border transition-transform duration-300 group-hover:scale-[1.03] ${
          isLight
            ? "border-white/20 bg-white text-navy"
            : "border-navy/10 bg-navy text-white shadow-sm"
        }`}
      >
        <svg
          width="30"
          height="30"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Subtle structural angle accent */}
          <path
            d="M4 29H32"
            stroke="#E88A32"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M27 7L32 7L32 12"
            stroke="#E88A32"
            strokeWidth="2"
            strokeLinecap="square"
          />
          {/* B monogram */}
          <path
            d="M7 24V10H13.5C15.7 10 17.2 11.2 17.2 13.1C17.2 14.5 16.4 15.6 15 16.1C16.8 16.6 17.8 17.9 17.8 19.7C17.8 22.3 16 24 13.2 24H7ZM10.4 15.1H12.8C13.6 15.1 14.1 14.5 14.1 13.7C14.1 12.9 13.6 12.4 12.8 12.4H10.4V15.1ZM10.4 21.5H13C14 21.5 14.6 20.9 14.6 19.8C14.6 18.8 14 18.1 13 18.1H10.4V21.5Z"
            fill={isLight ? "#102A43" : "#FFFFFF"}
          />
          {/* V monogram */}
          <path
            d="M19.2 10H22.6L25 19.3L27.4 10H30.5L26.5 24H23.5L19.2 10Z"
            fill="#E88A32"
          />
        </svg>
      </div>

      {/* Text Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-extrabold tracking-tight sm:text-xl ${
            isLight ? "text-white" : "text-navy"
          }`}
        >
          BV{" "}
          <span className={isLight ? "text-concrete" : "text-charcoal font-bold"}>
            CONSTRUCTION
          </span>
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-medium uppercase tracking-[0.2em] ${
              isLight ? "text-concrete/80" : "text-charcoal/65"
            }`}
          >
            Building Trust • Pune
          </span>
        )}
      </div>
    </Link>
  );
}
