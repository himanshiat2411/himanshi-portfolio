import frame from '../../../assets/grub-n-grab/phone.webp';
import { DESIGN } from '../../../content/grubngrab';
import { flag, usePic } from '../../tray/base';
import './grub.css';

export * from '../../tray/base';

// A picture that isn't a screen: something for sale, a photo of a person, a logo.
export const Photo = ({ name, alt = '', ...rest }) => {
  const { src, width, height } = usePic()(name);
  return <img src={src} width={width} height={height} alt={alt} loading="lazy" draggable="false" {...rest} />;
};

// These two screens start right at their title, so they need room for the camera.
const LOW = ['screens/sell', 'screens/swap-item'];

// A phone with one of the app's screens in it. With more than one screen, `at` says which one shows.
export const Phone = ({ screens, at = 0, className = '', children, ...rest }) => (
  <span className={`grub-phone ${className}`} {...rest}>
    <span>
      {screens.map((s, i) => (
        <Photo key={s.id} name={s.id} alt={i === at ? s.alt : ''} data-on={flag(i === at)} data-low={flag(LOW.includes(s.id))} />
      ))}
      {children}
    </span>
    <img src={frame} width="826" height="1654" alt="" loading="lazy" draggable="false" />
  </span>
);

// A paper tag on a string, like the one in the logo. note: a few small words over the main ones.
// blank: nothing is known yet, so it is an empty white one. Changing `turn` turns it over.
export const Tag = ({ note, blank, turn, className = '', children, ...rest }) => (
  <span className={`grub-tag ${className}`} data-blank={flag(blank)} {...rest}>
    <svg viewBox="0 0 24 54" width="24" height="54" aria-hidden="true">
      <path d="M12 52C3 36 5 12 12 1c7 11 9 35 0 51" />
    </svg>
    <span key={turn}>
      {note && <small>{note}</small>}
      <b>{children}</b>
    </span>
  </span>
);

// Someone is typing.
export const Dots = ({ label }) => (
  <span className="grub-dots" role={label && 'img'} aria-label={label}>
    <i />
    <i />
    <i />
  </span>
);

// How many people out of `of`.
export const Heads = ({ n, of }) => (
  <span className="grub-heads" aria-hidden="true">
    {Array.from({ length: of }, (_, i) => (
      <svg key={i} viewBox="0 0 16 20" data-lit={flag(i < n)} style={{ '--i': i }}>
        <circle cx="8" cy="5" r="4.2" />
        <path d="M.8 20c0-5 2.9-8.6 7.2-8.6s7.2 3.6 7.2 8.6z" />
      </svg>
    ))}
  </span>
);

// The choice behind a part, as two tags to trade: what it was, and what it is now. Then why, and what it costs.
export const Choice = ({ data }) => (
  <dl className="grub-choice">
    {Object.entries(DESIGN.sides)
      .filter(([side]) => data[side])
      .map(([side, name]) => (
        <div key={side} data-side={side}>
          <dt>{name}</dt>
          <dd>{data[side]}</dd>
        </div>
      ))}
  </dl>
);
