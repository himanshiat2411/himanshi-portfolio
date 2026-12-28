import { BRANDS } from '../../../content/sylus';
// The shared styles come first, so the ones here can change them.
import '../../tray/base';
import './sylus.css';

export * from '../../tray/base';

// Pieces of Sylus that more than one figure uses.

// The logo of Acen, the brand in the designs. It takes the colour of the words around it.
export const Acen = () => (
  <svg className="syl-acen" viewBox="0 0 100 72" aria-hidden="true">
    <path d="M25.6 39.9L41.82 23.68A11.8 11.8 0 0 0 41.82 7L41.67 6.85A11.8 11.8 0 0 0 24.99 6.85L7.33 24.51A11.8 11.8 0 0 0 7.33 41.2L33.33 67.2L50 50.53L66.67 67.2L92.5 41.36A11.8 11.8 0 0 0 92.5 24.68L75.01 7.17A11.8 11.8 0 0 0 58.33 7.17L25.6 39.9M42 7.2L50.2 15.3M60 39.9L75.53 24.37A11.8 11.8 0 0 0 75.53 7.69M75.53 24.37A11.8 11.8 0 0 1 92.21 24.37" />
  </svg>
);

export const Arrow = ({ back }) => (
  <svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true">
    <path d={back ? 'M19 8H1.5M8 1.5 1.5 8 8 14.5' : 'M1 8h17.5M12 1.5 18.5 8 12 14.5'} />
  </svg>
);

// The product's own two buttons: the one gradient in it, to go on, and a grey one to go back.
export const Go = ({ children, ...rest }) => (
  <button type="button" className="syl-go" {...rest}>
    {children}
    <Arrow />
  </button>
);

export const Back = ({ children, ...rest }) => (
  <button type="button" className="syl-back" {...rest}>
    <Arrow back />
    {children}
  </button>
);

// The thin bar on top of every step of the setup. at: how much of it is done, from 0 to 1.
export const Bar = ({ at }) => (
  <span className="syl-bar" aria-hidden="true">
    <i style={{ '--done': at }} />
  </span>
);

// The background of the login and the setup: the evening sky with thin circles.
export const Dusk = () => (
  <svg className="syl-dusk" viewBox="0 0 1363 838" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <circle cx="655" cy="766" r="119" />
    <circle cx="801" cy="679" r="119" />
    <circle cx="803" cy="-42" r="65" />
    <circle cx="724" cy="5" r="65" />
    <circle cx="1370" cy="843" r="516" />
  </svg>
);

// A client in the designs: the first two letters on a colour of its own.
export const Client = ({ id }) => (
  <i className="syl-client" data-client={id} aria-hidden="true">
    {BRANDS.find(b => b.id === id).short}
  </i>
);

// What a figure is for, or what it can do, on the right above it.
export const Aside = ({ children }) => <p className="syl-aside">{children}</p>;
