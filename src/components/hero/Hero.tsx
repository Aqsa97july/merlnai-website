import { Suspense, lazy, useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from 'react';
import { path, t, type Lang } from '../../i18n';
import { closestOutcome, makeLoomEvent, nextEventDelay, type LoomEvent } from '../../lib/loomPaths';
import { detectHeroTier, readForcedTier, type CapabilityResult, type HeroTier } from '../../lib/capability';
import DecodeHeading from './DecodeHeading';
import EventFeed, { type FeedLine } from './EventFeed';
import SignalLoomPoster from './SignalLoomPoster';
import type { LoomPointer } from './SignalLoomCanvas2D';
import '../../styles/hero-loom.css';

const SignalLoomScene = lazy(() => import('./SignalLoomScene'));
const SignalLoomCanvas2D = lazy(() => import('./SignalLoomCanvas2D'));

interface Props { lang: Lang; preview?: boolean }
const RESULT_POINTS = [
  { x: .93, y: .28 }, { x: .93, y: .44 }, { x: .93, y: .6 }, { x: .93, y: .76 },
];

function InputGlyphs({ labels, active }: { labels: string[]; active?: string }) {
  const paths = [
    <path d="M-7-9a3 3 0 0 1 4-3l4 3-3 4 7 7 4-3 4 4a3 3 0 0 1-3 4C-3 6-10-1-10-6a3 3 0 0 1 3-3Z" />,
    <path d="M-11-8h22v15h-13l-7 6v-6Z" />,
    <path d="M-9-12h18v24h-18zM-5-6h10M-5 0h10M-5 6h7" />,
    <path d="M-11-8h22l-2 20h-18zM-7-8v-5h14v5" />,
  ];
  return <div className="loom-inputs" aria-hidden="true">{labels.map((label, i) => <span className={`loom-input loom-input--${i + 1}${active === ['call', 'chat', 'form', 'order'][i] ? ' is-arriving' : ''}`} key={label}><svg viewBox="-16 -16 32 32">{paths[i]}</svg><span>{label}</span></span>)}</div>;
}

function OutcomeNodes({ labels, active }: { labels: string[]; active: number }) {
  const paths = [
    <path d="M-10-8h20v18h-20zM-6-12v8m12-8v8M-6-3h12M-6 2h3" />,
    <path d="m-10-8 20 0-2 18h-16zM-6-3h9m-9 5h6" />,
    <path d="M-8-12h12l5 5v19h-18zM4-12v6h5M-5 0h10m-10 5h10" />,
    <path d="m-10 0 7 7 14-15" />,
  ];
  return <div className="loom-outcomes" aria-hidden="true">{labels.map((label, i) => <div className={`loom-outcome${active === i ? ' is-resolving' : ''}`} key={label}>
    <span className="loom-outcome__ring"><svg viewBox="-16 -16 32 32">{paths[i]}</svg></span><span>{label}</span>
  </div>)}</div>;
}

const initialFeed = (items: string[]): FeedLine[] => items.map((text, index) => ({ text, state: index === 0 ? 'current' : 'waiting', id: index }));

export default function Hero({ lang, preview = false }: Props) {
  const content = t(lang).home;
  const inputLabels = content.loom.inputs;
  const outputLabels = content.loom.outcomes;
  const honesty = content.hero.honesty;
  const [tier, setTier] = useState<HeroTier>('lite');
  const [capability, setCapability] = useState<CapabilityResult | null>(null);
  const [feed, setFeed] = useState<FeedLine[]>(() => initialFeed(content.loom.feed));
  const [activeOutcome, setActiveOutcome] = useState(-1);
  const [activeEvent, setActiveEvent] = useState<LoomEvent>();
  const [sceneRequested, setSceneRequested] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const events = useRef<LoomEvent[]>([]);
  const pointer = useRef<LoomPointer>({ x: .5, y: .5, fine: false });
  const scroll = useRef(0);
  const sequence = useRef(0);
  const feedPosition = useRef(0);
  const transitionTimers = useRef<number[]>([]);
  const forcedTier = useRef(preview ? readForcedTier() : undefined);
  const autoDowngrade = useRef(!preview || (typeof window !== 'undefined' && new URLSearchParams(location.search).get('auto') === '1'));

  const onReady = useCallback(() => setSceneReady(true), []);
  const downgrade = useCallback(() => {
    if (!autoDowngrade.current) return;
    setTier('standard'); setSceneRequested(true); setSceneReady(false);
  }, []);
  const downgradeToLite = useCallback(() => {
    if (!autoDowngrade.current) return;
    setTier('lite'); setSceneReady(false);
  }, []);

  const injectEvent = useCallback((origin?: { x: number; y: number }) => {
    const id = sequence.current++;
    const draftEvent = makeLoomEvent(id, content.loom.feed[feedPosition.current % content.loom.feed.length], 0, performance.now(), origin);
    const inputLanes = ['call', 'chat', 'form', 'order'] as const;
    const laneY = [.23, .39, .55, .71];
    const clickedLane = origin ? laneY.reduce((best, y, index) => Math.abs(y - origin.y) < Math.abs(laneY[best] - origin.y) ? index : best, 0) : -1;
    const input = clickedLane >= 0 ? inputLanes[clickedLane] : draftEvent.input;
    const inputY = { call: .23, chat: .39, form: .55, order: .71 }[input];
    const eventOrigin = { x: .09, y: inputY };
    const outcome = closestOutcome(eventOrigin.x, eventOrigin.y, RESULT_POINTS);
    const lineIndex = feedPosition.current++ % content.loom.feed.length;
    const event = { ...draftEvent, input, line: content.loom.feed[lineIndex], outcome, startedAt: performance.now(), origin: eventOrigin };
    events.current = [...events.current.filter((item) => performance.now() - item.startedAt < item.duration), event].slice(-4);
    setActiveEvent(event);
    setFeed(content.loom.feed.map((text, index) => ({ text, state: index === lineIndex ? 'current' : index < lineIndex ? 'done' : 'waiting', id: id * 3 + index })));
    const resolveTimer = window.setTimeout(() => {
      setActiveOutcome(outcome);
      setFeed((lines) => lines.map((item, index) => ({ ...item, state: index === lineIndex ? 'done' : index === (lineIndex + 1) % lines.length ? 'current' : 'waiting' })));
      const clearTimer = window.setTimeout(() => setActiveOutcome((current) => current === outcome ? -1 : current), 520);
      transitionTimers.current.push(clearTimer);
    }, 1900);
    transitionTimers.current.push(resolveTimer);
    const settleTimer = window.setTimeout(() => setActiveEvent((current) => current?.id === id ? undefined : current), 2600);
    transitionTimers.current.push(settleTimer);
  }, [content.loom.feed]);

  useEffect(() => {
    let alive = true;
    const forced = forcedTier.current;
    void detectHeroTier(forced).then((result) => {
      if (!alive) return;
      setCapability(result);
      setTier(result.tier);
    });
    const onLiteMode = (event: Event) => {
      const enabled = Boolean((event as CustomEvent<{ enabled: boolean }>).detail?.enabled);
      if (enabled) { setTier('lite'); setSceneReady(false); }
      else void detectHeroTier(forcedTier.current).then((result) => { setCapability(result); setTier(result.tier); });
    };
    window.addEventListener('merln:lite-mode', onLiteMode);
    return () => { alive = false; window.removeEventListener('merln:lite-mode', onLiteMode); };
  }, []);

  useEffect(() => {
    if (tier === 'lite') { setSceneRequested(false); setSceneReady(false); return; }
    let timeout = 0;
    const schedule = () => setSceneRequested(true);
    if ('requestIdleCallback' in window) {
      const idle = window.requestIdleCallback(schedule, { timeout: 1200 });
      return () => window.cancelIdleCallback(idle);
    }
    timeout = window.setTimeout(schedule, 650);
    return () => window.clearTimeout(timeout);
  }, [tier]);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .01 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setTabVisible(!document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);

  useEffect(() => {
    const section = root.current;
    const video = section?.querySelector<HTMLVideoElement>('[data-hero-background]');
    if (!section || !video) return;
    const sources = [...video.querySelectorAll<HTMLSourceElement>('source[data-src]')];
    const connection = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    let loaded = false;

    const canPlay = () => !motionPreference.matches && !connection?.saveData;
    const loadAndPlay = () => {
      if (!inView || document.hidden || !canPlay()) return;
      if (!loaded) {
        sources.forEach((source) => { source.src = source.dataset.src ?? ''; });
        video.load();
        loaded = true;
      }
      void video.play().then(() => {
        section.classList.remove('is-background-video-failed');
        section.classList.add('is-background-video-playing');
      }).catch((error: unknown) => {
        if ((error as DOMException)?.name !== 'AbortError') section.classList.add('is-background-video-failed');
      });
    };
    const stop = () => video.pause();
    const clearSources = () => {
      stop();
      sources.forEach((source) => source.removeAttribute('src'));
      video.load();
      loaded = false;
      section.classList.remove('is-background-video-playing');
    };
    const onError = () => section.classList.add('is-background-video-failed');
    const onVisibility = () => document.hidden ? stop() : loadAndPlay();
    const onMotionPreference = () => {
      if (motionPreference.matches) {
        clearSources();
      } else loadAndPlay();
    };
    const onConnectionChange = () => connection?.saveData ? clearSources() : loadAndPlay();
    const observer = 'IntersectionObserver' in window
      ? new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; inView ? loadAndPlay() : stop(); }, { threshold: .01 })
      : undefined;

    observer?.observe(section);
    if (!observer) { inView = true; loadAndPlay(); }
    document.addEventListener('visibilitychange', onVisibility);
    motionPreference.addEventListener('change', onMotionPreference);
    connection?.addEventListener('change', onConnectionChange);
    video.addEventListener('error', onError);
    return () => {
      observer?.disconnect();
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
      motionPreference.removeEventListener('change', onMotionPreference);
      connection?.removeEventListener('change', onConnectionChange);
      video.removeEventListener('error', onError);
      section.classList.remove('is-background-video-playing', 'is-background-video-failed');
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!root.current) return;
      const rect = root.current.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.bottom) / Math.max(1, rect.height * .76)));
      scroll.current = progress;
      setScrollProgress(progress);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  useEffect(() => {
    if (capability?.reducedMotion) return;
    let timer = 0;
    let stopped = false;
    const schedule = () => {
      timer = window.setTimeout(() => {
        if (stopped) return;
        injectEvent();
        schedule();
      }, nextEventDelay());
    };
    schedule();
    return () => { stopped = true; window.clearTimeout(timer); transitionTimers.current.forEach(window.clearTimeout); transitionTimers.current = []; };
  }, [injectEvent, capability?.reducedMotion]);

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const fine = matchMedia('(pointer: fine)').matches;
    pointer.current = { x: Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)), y: Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height)), fine };
  };
  const onPointerLeave = () => { pointer.current = { ...pointer.current, fine: false }; };
  const onStageClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (motionReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const origin = { x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height };
    injectEvent(origin);
  };
  const motionReduced = capability?.reducedMotion || false;
  return <section className="signal-hero home-hero" ref={root} aria-labelledby="home-title" data-tier={tier} data-motion={motionReduced ? 'reduced' : 'active'}>
    <video className="signal-hero__background" data-hero-background muted autoPlay loop playsInline preload="none" tabIndex={-1} aria-hidden="true">
      <source data-src="/assets/motion/hero/merln-hero-desktop.mp4" type="video/mp4" />
    </video>
    <div className="signal-hero__wash" aria-hidden="true" />
    <div className="signal-hero__shell w">
      <div className="signal-hero__copy">
        <p className="signal-hero__eyebrow"><span />{content.hero.eyebrow}</p>
        <DecodeHeading text={content.hero.h1} />
        <p className="signal-hero__lead">{content.hero.lead}</p>
        <div className="signal-hero__actions">
          <a className="btn btn--primary btn--lg" href={path('contact', lang)}><span className="btn__label">{content.hero.cta}</span></a>
          <a className="btn btn--secondary btn--lg" href={path('solutions', lang)}><span className="btn__label">{content.hero.secondary}</span></a>
        </div>
        <p className="signal-hero__honesty">{honesty}</p>
      </div>
      <div className={`signal-hero__stage${sceneReady && !motionReduced ? ' is-live' : ''}`} ref={stage} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} onClick={onStageClick}>
        <SignalLoomPoster inputs={inputLabels} outcomes={outputLabels} activeOutcome={activeOutcome} activeEvent={activeEvent} scroll={scrollProgress} />
        {sceneRequested && tier === 'standard' && <Suspense fallback={null}><SignalLoomCanvas2D active={visible && tabVisible && !motionReduced} pointer={pointer} events={events} scroll={scroll} onReady={onReady} onDowngrade={downgradeToLite} /></Suspense>}
        {sceneRequested && tier === 'full' && <Suspense fallback={null}><SignalLoomScene active={visible && tabVisible && !motionReduced} pointer={pointer} events={events} scroll={scroll} onReady={onReady} onDowngrade={downgrade} /></Suspense>}
        <InputGlyphs labels={inputLabels} active={activeEvent?.input} />
        <OutcomeNodes labels={outputLabels} active={activeOutcome} />
        <span className="loom-exit" id="loom-exit" aria-hidden="true" />
      </div>
      <div className="signal-hero__feed-wrap"><EventFeed lines={feed} event={activeEvent} /></div>
    </div>
    <p className="sr-only">{content.loom.description}</p>
  </section>;
}
