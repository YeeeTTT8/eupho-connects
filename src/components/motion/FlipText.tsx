type Props = {
  text: string;
  className?: string;
};

/**
 * Roll/flip hover: the text rolls up on hover to reveal an identical neon
 * copy sitting one line below. Fires whenever the element — or any parent
 * <a>/<button> — is hovered. Pure CSS (see .flip in globals.css).
 */
export default function FlipText({ text, className }: Props) {
  return (
    <span className={`flip ${className ?? ""}`}>
      <span className="flip__inner" data-text={text}>
        {text}
      </span>
    </span>
  );
}
