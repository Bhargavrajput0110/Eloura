/**
 * Subtle tone-on-tone botanical damask background inspired directly by
 * Page 1 of ELÓURA's real oxblood burgundy menu cover PDF.
 */
export function BotanicalBackdrop() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.07]"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 800 900"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="eloura-botanical"
          x="0"
          y="0"
          width="260"
          height="260"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M130 20 C160 65, 200 90, 235 130 C190 140, 155 170, 130 235 C105 170, 70 140, 25 130 C60 90, 100 65, 130 20 Z"
            fill="none"
            stroke="#E8CFA8"
            strokeWidth="1.2"
          />
          <path
            d="M130 48 C148 85, 178 106, 205 130 C172 142, 148 166, 130 205 C112 166, 88 142, 55 130 C82 106, 112 85, 130 48 Z"
            fill="none"
            stroke="#E8CFA8"
            strokeWidth="0.9"
          />
          <path
            d="M0 0 C55 35, 85 70, 130 130 M260 0 C205 35, 175 70, 130 130 M0 260 C55 225, 85 190, 130 130 M260 260 C205 225, 175 190, 130 130"
            fill="none"
            stroke="#E8CFA8"
            strokeWidth="0.7"
            opacity="0.7"
          />
          <circle cx="130" cy="130" r="14" fill="none" stroke="#E8CFA8" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#eloura-botanical)" />
    </svg>
  );
}

/**
 * Delicate classical filigree ornament matching Page 2 & Page 7 of ELÓURA's real printed menu.
 */
export function FiligreeDivider({
  className = "w-28 h-5 text-champagne",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 14 H64 M116 14 H176"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.55"
      />
      <path
        d="M90 3 C94 9, 98 11, 108 14 C98 17, 94 19, 90 25 C86 19, 82 17, 72 14 C82 11, 86 9, 90 3 Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="90" cy="14" r="2.2" fill="currentColor" />
      <circle cx="66" cy="14" r="1.4" fill="currentColor" opacity="0.7" />
      <circle cx="114" cy="14" r="1.4" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

