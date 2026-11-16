export default function Logo({ size = 34, src = null }: { size?: number; src?: string | null }) {
  if (src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt="Eupho Connects" height={size + 8} style={{ height: size + 8, width: "auto", display: "block" }} />;
  }
  // Placeholder mark from the original mockup. Drop your real logo at public/logo.png to replace it.
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="Eupho Connects">
      <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="9" fill="#0A0A0A" stroke="#8B5CF6" strokeWidth="1.5" />
      <polygon points="20,3.5 24.5,15.5 36.5,20 24.5,24.5 20,36.5 15.5,24.5 3.5,20 15.5,15.5" fill="#8B5CF6" />
      <text x="20" y="25.5" textAnchor="middle" fontFamily="var(--font-sans), sans-serif" fontWeight={700} fontSize="15" fill="#0A0A0A">E</text>
    </svg>
  );
}
