"use client";

interface ShinyTextProps {
  text: string;
  className?: string;
  variant?: "light" | "dark";
}

export function ShinyText({
  text,
  className = "",
  variant = "light",
}: ShinyTextProps) {
  const gradient =
    variant === "light"
      ? "linear-gradient(110deg, rgba(232,180,166,0.75) 35%, rgba(255,248,238,1) 50%, rgba(201,172,130,0.75) 65%)"
      : "linear-gradient(110deg, rgba(158,50,31,0.85) 35%, rgba(215,146,60,1) 50%, rgba(158,50,31,0.85) 65%)";

  return (
    <span
      className={`shiny-text inline-block text-transparent ${className}`}
      style={{ backgroundImage: gradient }}
    >
      {text}
    </span>
  );
}

