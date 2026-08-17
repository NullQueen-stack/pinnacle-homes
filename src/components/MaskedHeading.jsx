/**
 * Renders a heading one line at a time behind an overflow mask, so each line
 * can slide up independently. Lines are authored explicitly in `src/data/site.js`
 * rather than split at runtime — the break points are a design decision.
 */
export default function MaskedHeading({ lines, as: Tag = 'h2', className = '', delay = 0 }) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span className="reveal-line" key={line} style={{ '--i': i + delay }}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
