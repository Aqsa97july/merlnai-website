import type { LoomEvent } from '../../lib/loomPaths';

export interface FeedLine { text: string; state: 'done' | 'current' | 'waiting'; id: number }

export default function EventFeed({ lines, event }: { lines: FeedLine[]; event?: LoomEvent }) {
  return <div className="loom-feed" aria-label="Live workflow event feed">
    <span className="loom-feed__eyebrow">{event ? event.line : lines[0]?.text}</span>
    <ul aria-live="polite" aria-relevant="text">
      {lines.map((line) => <li className={`loom-feed__line is-${line.state}`} key={line.id}>
        <span className="loom-feed__check" aria-hidden="true"><svg viewBox="0 0 18 18"><path d="m3 9 4 4 8-8" /></svg></span>
        <span>{line.text}</span>
      </li>)}
    </ul>
  </div>;
}
