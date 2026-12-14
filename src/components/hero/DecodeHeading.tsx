import { useEffect, useMemo, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+.';
const pickAccent = (words: string[]) => {
  const match = words.findIndex((word) => /^(business|software|attività|attivita|azienda|imprese)[.,!?]?$/i.test(word));
  return match >= 0 ? match : Math.max(0, words.length - 1);
};

export default function DecodeHeading({ text }: { text: string }) {
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const accentIndex = pickAccent(words);
  const [decoded, setDecoded] = useState(words);
  const [isDecoding, setIsDecoding] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const start = performance.now() + 420;
    const duration = 400;
    const tick = (now: number) => {
      if (now < start) { raf = requestAnimationFrame(tick); return; }
      const progress = Math.min(1, Math.max(0, (now - start) / duration));
      setIsDecoding(progress < 1);
      setDecoded(words.map((word, wordIndex) => {
        if (wordIndex !== accentIndex || progress >= 1) return word;
        const stable = Math.floor(word.length * progress);
        const head = word.slice(0, stable);
        const tail = word.slice(stable).split('').map(() => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join('');
        return head + tail;
      }));
      if (progress < 1) raf = requestAnimationFrame(tick);
      else setDecoded(words);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [words, accentIndex]);

  return <h1 className="loom-title" id="home-title">
    <span className="sr-only">{text}</span>
    <span className="loom-title__visual" aria-hidden="true">{decoded.map((word, index) => <span className={`loom-title__word${index === accentIndex ? ` is-accent${isDecoding ? ' is-decoding' : ''}` : ''}`} key={`${index}-${words[index]}`}><span className="loom-title__stable">{words[index]}</span>{index === accentIndex && <span className="loom-title__decode">{word}</span>}{index === accentIndex && <svg className="loom-title__underline" viewBox="0 0 180 12" preserveAspectRatio="none"><path d="M3 8C43 2 98 3 175 7" /></svg>}</span>)}</span>
  </h1>;
}
