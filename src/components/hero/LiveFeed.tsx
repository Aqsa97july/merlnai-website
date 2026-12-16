export interface FeedEntry { text: string; state: 'waiting' | 'current' | 'done'; key: number }
interface Props { title: string; entries: FeedEntry[] }

export default function LiveFeed({ title, entries }: Props) {
  return <aside className="workflow-feed" aria-hidden="true">
    <span className="workflow-feed__title">{title}</span>
    <ul>{entries.map((entry) => <li className={`workflow-feed__entry is-${entry.state}`} key={entry.key}>
      <span className="workflow-feed__check"><svg viewBox="0 0 16 16"><path d="m3 8 3.2 3.2L13 4.7" /></svg></span>
      <span>{entry.text}</span>
    </li>)}</ul>
  </aside>;
}
