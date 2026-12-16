import { lazy, Suspense, type CSSProperties, type MouseEvent, type MutableRefObject, type PointerEvent } from 'react';
import type { HeroTier } from '../../lib/capability';
import type { StagePointer } from '../../lib/tempo';
import type { FeedEntry } from './LiveFeed';
import LiveFeed from './LiveFeed';
import PauseControl from './PauseControl';
import StagePoster from './StagePoster';

const AiOrb = lazy(() => import('./AiOrb'));
const AiOrbCanvas2D = lazy(() => import('./AiOrbCanvas2D'));

interface Props {
  tier: HeroTier; active: boolean; paused: boolean; labels: string[]; outputs: string[];
  feedTitle: string; feed: FeedEntry[]; pauseLabel: string; playLabel: string;
  activeInputs: number[]; activeOutputs: number[]; rush: boolean; swirl: boolean;
  energy: number; impulse: number; pointer: MutableRefObject<StagePointer>;
  onDowngrade: () => void;
  onTogglePause: () => void; onStageClick: (event: MouseEvent<HTMLDivElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLDivElement>) => void;
}

function Glyph({ kind }: { kind: number }) {
  const glyphs = [
    <><path d="M7 4h3l2 5-2 2a13 13 0 0 0 5 5l2-2 5 2v3a2 2 0 0 1-2 2A18 18 0 0 1 4 6a2 2 0 0 1 3-2Z" /></>,
    <><path d="M4 5h16v11H11l-5 4v-4H4z" /><circle cx="9" cy="10.5" r=".7"/><circle cx="12" cy="10.5" r=".7"/><circle cx="15" cy="10.5" r=".7"/></>,
    <><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/><path d="M9 2v4m6-4v4"/></>,
    <><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V5a3 3 0 0 1 6 0v3"/></>,
  ];
  return <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{glyphs[kind]}</svg>;
}

function InputMicro({ kind }: { kind: number }) {
  if (kind === 0) return <span className="micro micro-wave">{Array.from({ length: 12 }, (_, index) => <i key={index} style={{ '--bar': index } as CSSProperties} />)}</span>;
  if (kind === 1) return <span className="micro micro-message"><i/><i/><i/><b/><b/></span>;
  if (kind === 2) return <span className="micro micro-form"><i/><i/><i/><b>✓</b></span>;
  return <span className="micro micro-order"><i/><b/><b/><b/></span>;
}

function OutputMicro({ kind }: { kind: number }) {
  if (kind === 0) return <span className="micro micro-calendar">{Array.from({ length: 9 }, (_, index) => <i className={index === 4 ? 'is-marked' : ''} key={index}/>)}</span>;
  if (kind === 1) return <span className="micro micro-lead"><i/><b/><b/><b/></span>;
  if (kind === 2) return <span className="micro micro-quote"><i/><b/><b/><b/><em/></span>;
  return <span className="micro micro-kanban"><i/><i/><i/><b/></span>;
}

function SignalCards({ labels, outputs, activeInputs, activeOutputs, paused }: Pick<Props, 'labels' | 'outputs' | 'activeInputs' | 'activeOutputs' | 'paused'>) {
  return <>
    <div className="workflow-cards workflow-cards--input">
      {labels.map((label, index) => <article className={`workflow-card workflow-card--input${activeInputs.includes(index) ? ' is-active is-firing' : ''}`} data-card-index={index} key={label}>
        <span className="workflow-card__icon"><Glyph kind={index}/></span><span className="workflow-card__body"><strong>{label}</strong><InputMicro kind={index}/></span>
      </article>)}
    </div>
    <div className="workflow-cards workflow-cards--output">
      {outputs.map((label, index) => <article className={`workflow-card workflow-card--output${activeOutputs.includes(index) ? ' is-active is-printing' : ''}`} data-card-index={index} key={label}>
        <span className="workflow-card__body"><strong>{label}</strong><OutputMicro kind={index}/></span><span className="workflow-card__icon"><Glyph kind={index}/></span>
      </article>)}
    </div>
  </>;
}

export default function WorkflowStage(props: Props) {
  const { tier, active, paused, labels, outputs, feedTitle, feed, pauseLabel, playLabel, activeInputs, activeOutputs, rush, swirl, energy, impulse, pointer, onDowngrade, onTogglePause, onStageClick, onPointerMove } = props;
  return <div className={`workflow-stage${rush ? ' is-rush' : ''}${paused ? ' is-paused' : ''}`} data-workflow-stage data-tier={tier} data-swirl={swirl ? 'true' : 'false'} onClick={onStageClick} onPointerMove={onPointerMove}>
    <div className="workflow-stage__art" aria-hidden="true">
      <svg className="workflow-connectors" viewBox="0 0 1000 640" preserveAspectRatio="none">
        <defs><linearGradient id="workflow-wire"><stop stopColor="var(--plum)"/><stop offset="1" stopColor="var(--lilac)"/></linearGradient></defs>
        <g className="workflow-connectors__in"><path d="M150 96 C300 96 322 180 464 270"/><path d="M150 246 C300 246 344 270 464 302"/><path d="M150 394 C300 394 344 368 464 338"/><path d="M150 544 C300 544 322 462 464 370"/></g>
        <g className="workflow-connectors__out"><path d="M536 270 C680 180 700 96 850 96"/><path d="M536 302 C654 270 700 246 850 246"/><path d="M536 338 C654 368 700 394 850 394"/><path d="M536 370 C680 462 700 544 850 544"/></g>
        <path className="workflow-connectors__traveler" d="M150 96 C300 96 322 180 464 270 C680 180 700 96 850 96" />
      </svg>
      <SignalCards labels={labels} outputs={outputs} activeInputs={activeInputs} activeOutputs={activeOutputs} paused={paused}/>
      <div className="workflow-orb" data-orb>
        {tier === 'full'
          ? <Suspense fallback={<StagePoster/>}><AiOrb active={active && !paused} energy={energy} impulse={impulse} pointer={pointer} swirl={swirl} onDowngrade={onDowngrade}/></Suspense>
          : tier === 'standard'
            ? <Suspense fallback={<StagePoster/>}><AiOrbCanvas2D active={active && !paused} energy={energy}/></Suspense>
            : <StagePoster/>}
      </div>
      <LiveFeed title={feedTitle} entries={feed}/>
      <span className="workflow-flood" />
    </div>
    <PauseControl paused={paused} pauseLabel={pauseLabel} playLabel={playLabel} onToggle={onTogglePause}/>
  </div>;
}
