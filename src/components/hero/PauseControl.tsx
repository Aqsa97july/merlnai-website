interface Props { paused: boolean; pauseLabel: string; playLabel: string; onToggle: () => void }

export default function PauseControl({ paused, pauseLabel, playLabel, onToggle }: Props) {
  const label = paused ? playLabel : pauseLabel;
  return <button className="workflow-pause" type="button" aria-label={label} aria-pressed={paused} onPointerDown={(event) => event.stopPropagation()} onClick={(event) => { event.stopPropagation(); onToggle(); }}>
    {paused
      ? <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 10 7-10 7V5Z" /></svg>
      : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zm5 0h3v14h-3z" /></svg>}
    <span>{label}</span>
  </button>;
}
