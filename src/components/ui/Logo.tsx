type Props = {
  size?: number;
  className?: string;
};

/**
 * Eupho Connects mark — a hand-drawn-style 5-point star with a lowercase "e",
 * recreated as SVG so it stays crisp at any size. Swap for /public/logo.png
 * if an exact raster is preferred.
 */
export default function Logo({ size = 30, className }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={className}
      aria-hidden
    >
      <path
        d="M50 2 L61.2 34.6 L95.7 35.2 L68.1 55.9 L78.2 88.8 L50 69 L21.8 88.8 L31.9 55.9 L4.3 35.2 L38.8 34.6 Z"
        fill="#6E0DE6"
      />
      <text
        x="50"
        y="66"
        textAnchor="middle"
        fontFamily="var(--font-display), sans-serif"
        fontSize="46"
        fontWeight="700"
        fill="#ffffff"
      >
        e
      </text>
    </svg>
  );
}
