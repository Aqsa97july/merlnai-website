import type { LoomEvent } from '../../lib/loomPaths';
type Props = { inputs: string[]; outcomes: string[]; activeOutcome?: number; activeEvent?: LoomEvent; scroll?: number };

const ribbonPath = (index: number, scroll = 0) => {
  const startY = 170 + (index % 4) * 94;
  const twistY = 230 + Math.sin(index * 1.71) * 92;
  const endY = 184 + (index % 4) * 92;
  const lane = 0.52 + (index % 4) * 0.15;
  const convergeY = 170 + (startY - 170) * (1 - scroll) + scroll * 400;
  const centerY = twistY + (320 + scroll * 200 - twistY) * scroll;
  const exitX = 918 + (500 - 918) * scroll;
  const exitY = lane * 640 + (580 - lane * 640) * scroll;
  return `M 244 ${startY} C 390 ${startY} 380 ${centerY} 492 ${centerY} C 615 ${centerY} 634 ${endY + (convergeY - endY) * scroll} 795 ${endY + (convergeY - endY) * scroll} C 852 ${endY + (convergeY - endY) * scroll} 865 ${exitY} ${exitX} ${exitY}`;
};

const routePath = (event?: LoomEvent) => {
  if (!event) return '';
  const y = Math.max(0, Math.min(640, (event.origin?.y ?? [.23, .39, .55, .71][Math.max(0, ['call', 'chat', 'form', 'order'].indexOf(event.input))]) * 640));
  const x = Math.max(70, Math.min(790, (event.origin?.x ?? .09) * 1000));
  const targetY = [180, 280, 380, 480][event.outcome];
  const centerY = 320 + (y - 320) * .18;
  return `M ${x} ${y} C ${x + 155} ${y} 410 ${centerY} 520 ${centerY} C 625 ${centerY} 650 ${targetY} 795 ${targetY} C 850 ${targetY} 866 ${targetY} 918 ${targetY}`;
};

export default function SignalLoomPoster({ inputs, outcomes, activeOutcome = -1, activeEvent, scroll = 0 }: Props) {
  const inputsY = [170, 270, 370, 470];
  const outcomesY = [180, 280, 380, 480];
  return <svg className="loom-poster" viewBox="0 0 1000 640" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false">
    <defs>
      <radialGradient id="loom-aura"><stop offset="0" stopColor="var(--brand-lilac)" stopOpacity=".28"/><stop offset="1" stopColor="var(--brand-lilac)" stopOpacity="0"/></radialGradient>
      <linearGradient id="loom-thread"><stop stopColor="var(--brand-plum)" stopOpacity=".18"/><stop offset=".52" stopColor="var(--brand-plum)"/><stop offset="1" stopColor="var(--brand-lilac)" stopOpacity=".62"/></linearGradient>
    </defs>
    <ellipse cx="650" cy="330" rx="350" ry="280" fill="url(#loom-aura)" />
    <g className="loom-poster__threads" fill="none" strokeLinecap="round">
      {Array.from({ length: 7 }, (_, index) => <path className={`loom-poster__thread loom-poster__thread--${index % 3}`} d={ribbonPath(index, scroll)} key={index} />)}
      {activeEvent && <g className="loom-poster__transaction" key={activeEvent.id}>
        <path className="loom-poster__route-halo" d={routePath(activeEvent)} />
        <path className="loom-poster__route" d={routePath(activeEvent)} pathLength="1" />
        <circle className="loom-poster__traveler" r="5"><animateMotion dur="2.1s" fill="freeze" calcMode="linear" keyPoints="0;.52;.52;1" keyTimes="0;.44;.64;1" path={routePath(activeEvent)} /></circle>
      </g>}
    </g>
    <g className={`loom-poster__core${activeEvent ? ' is-processing' : ''}`} aria-hidden="true">
      <circle className="loom-poster__core-ring" cx="590" cy="320" r="54" />
      <circle className="loom-poster__core-disc" cx="590" cy="320" r="31" />
      <path className="loom-poster__core-mark" d="M578 320h8l5-11 7 22 5-11h9" />
    </g>
    <g className="loom-poster__inputs" fill="none" stroke="var(--brand-ink)" strokeWidth="2">
      {inputsY.map((y, i) => <g transform={`translate(128 ${y})`} key={i}>
        <circle r="25" fill="var(--brand-pearl)" stroke="var(--brand-lilac)" />
        {i === 0 && <path d="M-8-10a3 3 0 0 1 4-3l4 3-3 5 7 7 5-3 3 4a3 3 0 0 1-3 4C-4 5-11-2-11-8a3 3 0 0 1 3-2Z"/>}
        {i === 1 && <path d="M-11-8h22v15h-13l-7 6v-6Z"/>}
        {i === 2 && <path d="M-9-12h18v24h-18zM-5-6h10M-5 0h10M-5 6h7"/>}
        {i === 3 && <path d="M-11-8h22l-2 20h-18zM-7-8v-5h14v5"/>}
        <text x="38" y="5" fill="var(--brand-muted)" stroke="none">{inputs[i]}</text>
      </g>)}
    </g>
    <g className="loom-poster__outcomes" fill="none" stroke="var(--brand-ink)" strokeWidth="2">
      {outcomesY.map((y, i) => <g className={activeOutcome === i ? 'is-resolving' : ''} transform={`translate(918 ${y})`} key={i}>
        <circle className="loom-poster__ring" r="27" fill={activeOutcome === i ? 'var(--brand-plum)' : 'var(--brand-pearl)'} />
        {i === 0 && <path d="M-10-8h20v18h-20zM-6-12v8m12-8v8M-6-3h12M-6 2h3"/>}
        {i === 1 && <path d="m-10-8 20 0-2 18h-16zM-6-3h9m-9 5h6"/>}
        {i === 2 && <path d="M-8-12h12l5 5v19h-18zM4-12v6h5M-5 0h10m-10 5h10"/>}
        {i === 3 && <path d="m-10 0 7 7 14-15"/>}
        <text x="-42" y="5" textAnchor="end" fill="var(--brand-muted)" stroke="none">{outcomes[i]}</text>
      </g>)}
    </g>
  </svg>;
}
