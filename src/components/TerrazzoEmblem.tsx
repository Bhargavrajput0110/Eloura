/**
 * Custom architectural line motif inspired directly by Eloura's
 * blush-pink concentric terrazzo floor inlay and circular fringe canopy.
 */
export function TerrazzoEmblem({
  className = "w-14 h-7 text-blush",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 50C12 23.49 33.49 2 60 2C86.51 2 108 23.49 108 50"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="24 12 36 10"
      />
      <path
        d="M27 50C27 31.77 41.77 17 60 17C78.23 17 93 31.77 93 50"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="18 10 26 8"
      />
      <path
        d="M42 50C42 40.06 50.06 32 60 32C69.94 32 78 40.06 78 50"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="60" cy="48" r="2.8" fill="currentColor" />
    </svg>
  );
}

