import { COMPETITORS, CHRISTMAS, LOOKING_BACK, METRICS, OUTCOME, PROBLEM, PRODUCT, REDESIGN, RESEARCH, STUDIO, BUYING } from '../../../content/takshila';
import { PHONES } from '../../../content/takshilaPhones';
import { flag, Phone, pic, Ticks, useSeen, View } from './base';

// Every chapter opens on a slide. The same slides, small, are on the wheel that opens beside the chapter list
// (Wheel.jsx), so everything in them is sized by the slide's own width.

const Photo = ({ name, focus }) => <img className="tak-slide-photo" src={pic(name).src} alt="" loading="lazy" draggable="false" style={{ objectPosition: focus }} />;

const ART = {
  product: () => <span className="tak-slide-mark" />,

  research: () => (
    <>
      <span className="tak-slide-count">{RESEARCH.interviews.led.of}</span>
      <span className="tak-slide-note">
        <Ticks n={RESEARCH.interviews.led.of} />
        interviews
      </span>
    </>
  ),

  // Only words, so on the page this card is as tall as they are.
  competitors: () => null,

  problem: () => <Photo name="photo/stones" focus="58% 50%" />,

  'design-studio': () => (
    <>
      <Photo name="photo/ring" focus="50% 62%" />
      <span className="tak-slide-prompt">
        An oval diamond ring in yellow gold, with a little sparkle on each side, for my mother
        <svg viewBox="0 0 16 16">
          <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" />
        </svg>
      </span>
    </>
  ),

  christmas: () => <Photo name="christmas-ring" focus="50% 40%" />,

  buying: () => (
    <span className="tak-slide-clicks">
      {BUYING.checkout.rows.map(row => (
        <b key={row.label}>
          {row.clicks}
          <small>
            <Ticks n={row.clicks} />
            {row.after ? 'at most, now' : 'clicks to check out'}
          </small>
        </b>
      ))}
    </span>
  ),

  redesign: () => (
    <>
      <View className="tak-slide-old" name="before-orders" box={[270, 70, 900, 520]} />
      <View className="tak-slide-new" name="screen-my-activity" box={[290, 60, 900, 800]} />
    </>
  ),

  phones: () => (
    <span className="tak-slide-phones">
      {['studio/09', 'studio/17', 'pages/home', 'bag/05', 'account/02'].map((shot, i) => (
        <Phone key={shot} shot={shot} style={{ '--i': i }} />
      ))}
    </span>
  ),

  outcome: () => <View className="tak-slide-window" name="live/product" box={[0, 0, 1440, 720]} />,

  // The six numbers, by the way each should move.
  'success-metrics': () => (
    <span className="tak-slide-ways">
      {METRICS.items.map(m => (
        <svg key={m.name} data-way={m.way} viewBox="0 0 24 64">
          <path d="M12 63V1.5M1.5 12L12 1.5 22.5 12" />
        </svg>
      ))}
    </span>
  ),

  'looking-back': () => null
};

const SAYS = {
  product: PRODUCT,
  research: RESEARCH,
  competitors: COMPETITORS,
  problem: PROBLEM,
  'design-studio': STUDIO,
  christmas: CHRISTMAS,
  buying: BUYING,
  redesign: REDESIGN,
  phones: PHONES,
  outcome: OUTCOME,
  'success-metrics': METRICS,
  'looking-back': LOOKING_BACK
};

// chapter: { id, label, title }. as: a real heading on the page, and plain text on the wheel.
export const Slide = ({ chapter, as: Heading = 'span', seen = true }) => {
  const Art = ART[chapter.id];
  return (
    <div className="tak-slide" data-slide={chapter.id} data-seen={flag(seen)}>
      <div>
        <Art />
        <Heading className="tak-slide-words" id={Heading === 'span' ? undefined : `${chapter.id}-heading`}>
          <span>{chapter.title || chapter.label}</span> {SAYS[chapter.id].heading}
        </Heading>
      </div>
    </div>
  );
};

export const Chapter = ({ chapter, children }) => {
  const [ref, seen] = useSeen();
  return (
    <section className="tak-chapter" id={chapter.id} aria-labelledby={`${chapter.id}-heading`}>
      <div ref={ref} className="tak-opener">
        <Slide chapter={chapter} as="h2" seen={seen} />
        {SAYS[chapter.id].text?.map(t => (
          <p key={t}>{t}</p>
        ))}
      </div>
      {children}
    </section>
  );
};
