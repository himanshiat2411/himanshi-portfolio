import { pictures } from '../../case/images';
import { flag } from '../../tray/base';
import './takshila.css';

// What the figures of the Takshila case study are made of: everything in src/components/tray/base.jsx, and a
// phone with one of its screens.
export * from '../../tray/base';

export const pic = pictures('takshila');

const phones = import.meta.glob('../../../assets/takshila/phone/**/*.webp', { eager: true, import: 'default' });
export const phoneSrc = shot => phones[`../../../assets/takshila/phone/${shot}.webp`];

// A phone with one of the screens in it. top: how far down the screen starts, in the picture's own pixels
// (it is 600 wide). scrolls: a long screen can be scrolled inside the phone. behind: a style for what shows
// until the screen is there.
export const Phone = ({ shot, alt = '', top = 0, scrolls, eager, behind, className = '', children, ...rest }) => (
  <div className={`tak-phone ${className}`} {...rest}>
    <div data-dark={flag(shot.startsWith('book'))} data-scrolls={flag(scrolls)} tabIndex={scrolls ? 0 : undefined} style={behind}>
      <img src={phoneSrc(shot)} alt={alt} loading={eager ? 'eager' : 'lazy'} draggable="false" style={top ? { '--top': top / 6 } : undefined} />
    </div>
    {children}
  </div>
);
