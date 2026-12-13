import Link from "next/link";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
};

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 text-wine ${className ?? ""}`}
      aria-label="Lacrada, ir al inicio"
    >
      <svg
        viewBox="0 0 256 256"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="logo-seal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C91E42" />
            <stop offset="100%" stopColor="#8E122D" />
          </linearGradient>
          <linearGradient id="logo-paper" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF9FA" />
            <stop offset="100%" stopColor="#F7DCE2" />
          </linearGradient>
        </defs>
        <g>
          <rect
            x="28"
            y="72"
            width="200"
            height="136"
            rx="10"
            fill="url(#logo-paper)"
            stroke="#5A0F24"
            strokeWidth="5"
          />
          <path
            d="M28 82 L128 148 L228 82"
            fill="none"
            stroke="#5A0F24"
            strokeWidth="4"
            strokeLinejoin="round"
            opacity="0.35"
          />
          <path
            d="M28 208 L104 140"
            fill="none"
            stroke="#5A0F24"
            strokeWidth="3"
            opacity="0.18"
          />
          <path
            d="M228 208 L152 140"
            fill="none"
            stroke="#5A0F24"
            strokeWidth="3"
            opacity="0.18"
          />
          <path
            d="M28 72 L128 152 L228 72"
            fill="#FBECEF"
            stroke="#5A0F24"
            strokeWidth="5"
            strokeLinejoin="round"
          />
        </g>
        <g transform="translate(128 150)">
          <circle r="34" fill="url(#logo-seal)" />
          <g fill="#A31435">
            <circle cx="0" cy="-33" r="4.5" />
            <circle cx="16" cy="-29" r="4.5" />
            <circle cx="28" cy="-18" r="4.5" />
            <circle cx="33" cy="-2" r="4.5" />
            <circle cx="29" cy="15" r="4.5" />
            <circle cx="18" cy="27" r="4.5" />
            <circle cx="2" cy="33" r="4.5" />
            <circle cx="-14" cy="29" r="4.5" />
            <circle cx="-27" cy="19" r="4.5" />
            <circle cx="-33" cy="3" r="4.5" />
            <circle cx="-30" cy="-13" r="4.5" />
            <circle cx="-19" cy="-27" r="4.5" />
          </g>
          <circle r="30" fill="url(#logo-seal)" />
          <circle r="24" fill="none" stroke="#F7DCE2" strokeWidth="1.8" opacity="0.45" />
          <path
            d="M0 10 L-2.2 7.8 C-10.5 0.5 -15 -3.8 -15 -9.5 C-15 -14.2 -11.4 -17.5 -7 -17.5 C-4.2 -17.5 -1.5 -16.2 0 -14 C1.5 -16.2 4.2 -17.5 7 -17.5 C11.4 -17.5 15 -14.2 15 -9.5 C15 -3.8 10.5 0.5 2.2 7.8 Z"
            fill="#FBECEF"
            opacity="0.96"
          />
        </g>
      </svg>
      {showWordmark && (
        <span className="font-display text-[1.7rem] leading-none tracking-[-0.02em] text-wine">
          Lacrada
        </span>
      )}
    </Link>
  );
}
