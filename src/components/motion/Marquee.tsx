"use client";

type Props = {
  items: string[];
  /** Seconds per full loop. */
  duration?: number;
  reverse?: boolean;
  className?: string;
  separator?: React.ReactNode;
};

/**
 * Infinite horizontal marquee. The track holds two copies of the content and
 * translates -50%, so the loop is seamless. Pauses on hover.
 */
export default function Marquee({
  items,
  duration = 28,
  reverse = false,
  className,
  separator,
}: Props) {
  const content = (
    <>
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center">
          <span className="px-6">{item}</span>
          <span aria-hidden className="text-violet/70">
            {separator ?? "✳"}
          </span>
        </span>
      ))}
    </>
  );

  return (
    <div className={`marquee overflow-hidden ${className ?? ""}`}>
      <div
        className="marquee-track"
        data-reverse={reverse}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <span className="inline-flex items-center">{content}</span>
        <span className="inline-flex items-center" aria-hidden>
          {content}
        </span>
      </div>
    </div>
  );
}
