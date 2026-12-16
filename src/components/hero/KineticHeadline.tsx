interface Props { text: string }

export default function KineticHeadline({ text }: Props) {
  const words = text.split(/(\s+)/).filter(Boolean);
  let wordIndex = 0;
  let emphasized = false;
  return <h1 className="workflow-title" id="home-title" aria-label={text}>
    <span className="workflow-title__visual" aria-hidden="true">{words.map((part, index) => {
      if (/^\s+$/.test(part)) return <span className="workflow-title__space" key={`space-${index}`}>{part}</span>;
      const current = wordIndex++;
      const accent = !emphasized && /^AI[.,:]?$/i.test(part);
      if (accent) emphasized = true;
      const content = accent ? <span className="workflow-title__pill">{part}</span> : part;
      return <span className={`workflow-title__word${accent ? ' is-emphasis' : ''}`} style={{ '--word-index': current } as React.CSSProperties} key={`word-${index}`}>{content}</span>;
    })}</span>
  </h1>;
}
