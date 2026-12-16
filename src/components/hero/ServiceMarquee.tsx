import { path, type Lang } from '../../i18n';
import { SERVICES } from '../../data/services';

interface Props { lang: Lang; names: string[]; paused: boolean; label: string }

function ServiceRow({ lang, names, reverse = false, duplicate = false }: Props & { reverse?: boolean; duplicate?: boolean }) {
  const services = reverse ? [...SERVICES].reverse() : SERVICES;
  return <div className={`workflow-marquee__track${reverse ? ' is-reverse' : ''}`} aria-hidden={duplicate || undefined}>
    {services.map((service) => <a
      className={`workflow-service-chip tone-${service.n % 4}`}
      href={`${path(service.page, lang)}#${service.target}`}
      tabIndex={duplicate ? -1 : undefined}
      key={`${duplicate ? 'copy-' : ''}${service.n}`}
    >{names[service.n - 1]}</a>)}
  </div>;
}

export default function ServiceMarquee({ lang, names, paused, label }: Props) {
  const duration = `${Math.max(30, Math.round(names.join(' ').length / 34))}s`;
  return <nav className={`workflow-marquee${paused ? ' is-paused' : ''}`} aria-label={label} style={{ '--marquee-duration': duration } as React.CSSProperties}>
    <div className="workflow-marquee__row"><ServiceRow lang={lang} names={names} paused={paused} label={label} /><ServiceRow lang={lang} names={names} paused={paused} label={label} duplicate /></div>
    <div className="workflow-marquee__row is-second"><ServiceRow lang={lang} names={names} paused={paused} label={label} reverse /><ServiceRow lang={lang} names={names} paused={paused} label={label} reverse duplicate /></div>
  </nav>;
}
