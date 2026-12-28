import { KIT } from '../../../content/grubngrab';
import { flag } from './base';

// The app's own menu icons, from the Figma file.
const ICONS = {
  Home: (
    <g data-line="">
      <path d="M3.5 10.5 14 2.33l10.5 8.17v12.83a2.33 2.33 0 0 1-2.33 2.34H5.83a2.33 2.33 0 0 1-2.33-2.34z" />
      <path d="M10.5 25.67V14h7v11.67" />
    </g>
  ),
  Swap: (
    <path
      transform="translate(2.33 2.2)"
      d="M11.5.59a3.5 3.5 0 0 1 3.83-.04l4.84 3.08h2c.64 0 1.16.52 1.16 1.17v10.5c0 .64-.52 1.17-1.16 1.17h-1.78c.07 1.1-.45 2.22-1.5 2.85l-5.94 3.57c-.75.45-1.68.44-2.41-.01-.82.72-2.08.8-2.99.08l-6-4.71a2.33 2.33 0 0 1-.66-2.85A2.33 2.33 0 0 1 0 13.56V4.8c0-.65.52-1.17 1.17-1.17h5.77L11.5.59ZM2.53 13.72l.81-.71a3.5 3.5 0 0 1 4.9.28l3.15 3.47a3.5 3.5 0 0 1 .46 4.07l5.84-3.51a.7.7 0 0 0 .33-.92l-5.17-7.23a1.17 1.17 0 0 0-1.28-.44l-2.9.87a3.5 3.5 0 0 1-3.48-.88l-.34-.34a2.33 2.33 0 0 1-.56-2.41H2.33v7.59l.2.16Zm11.54-11.2a1.17 1.17 0 0 0-1.27.01l-6.3 4.2.34.34c.3.31.75.42 1.16.29l2.9-.87a3.5 3.5 0 0 1 3.85 1.32l4.52 6.32H21V5.97h-.83a2.33 2.33 0 0 1-1.25-.37l-4.85-3.08ZM4.88 14.77l-1.89 1.65 6 4.71.82-1.44a1.17 1.17 0 0 0-.15-1.36l-3.15-3.47a1.17 1.17 0 0 0-1.63-.09Z"
    />
  ),
  Sell: (
    <g data-line="">
      <circle cx="14" cy="14" r="11" />
      <path d="M14 9v10M9 14h10" />
    </g>
  ),
  Inbox: (
    <path
      transform="translate(1.17 2.33)"
      d="M21.58 0a4.08 4.08 0 0 1 3.54 6.13l-8.75 15.15a4.08 4.08 0 0 1-7.48-.98L6.83 12.6 1.2 6.97A4.08 4.08 0 0 1 4.08 0h17.5ZM4.08 2.33a1.75 1.75 0 0 0-1.23 2.99l5.22 5.22 8.14-4.7a1.17 1.17 0 1 1 1.16 2.02l-8.14 4.7 1.91 7.13a1.75 1.75 0 0 0 3.21.42l8.75-15.15a1.75 1.75 0 0 0-1.52-2.63H4.08Z"
    />
  ),
  Profile: (
    <path
      transform="translate(4.67 1.17)"
      d="M0 24.5a9.33 9.33 0 0 1 18.67 0h-2.34a7 7 0 0 0-14 0H0ZM9.33 14a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm0-2.33a4.67 4.67 0 1 0 0-9.34 4.67 4.67 0 0 0 0 9.34Z"
    />
  )
};

const { items } = KIT.parts.nav;

// The app's bottom menu, with the notch that moves to the page you are on. onPick: it works.
const Nav = ({ at = 0, onPick }) => {
  const Item = onPick ? 'button' : 'span';
  return (
    <span className="grub-nav" style={{ '--at': at }}>
      <span>
        <svg viewBox="-145 0 290 172" aria-hidden="true">
          <path d="M-145 0c20 2 33 20 39 38 8 24 12 42 18 58 12 38 36 76 88 76s76-38 88-76c6-16 10-34 18-58 6-18 19-36 39-38z" />
          <circle cy="72" r="73" />
        </svg>
        {items.map((name, i) => (
          <Item key={name} data-on={flag(i === at)} {...(onPick && { type: 'button', 'aria-pressed': i === at, onClick: () => onPick(i) })}>
            <svg viewBox="0 0 28 28" aria-hidden="true">
              {ICONS[name]}
            </svg>
            {name}
          </Item>
        ))}
      </span>
    </span>
  );
};

export default Nav;
