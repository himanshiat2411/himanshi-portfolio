import { useState } from 'react';

import { KIT } from '../../../content/finworld';
import { flag, Part, usePic } from './base';

const WHITE = { name: 'White', hex: '#FFFFFF' };
const COLORS = [...KIT.colors, WHITE];

// How bright a colour is, and the contrast of two, the way WCAG 2.2 works them out.
const bright = hex => {
  const [r, g, b] = [1, 3, 5]
    .map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [low, high] = [bright(a), bright(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
};
const STEPS = [3, 4.5, 7];

const Kit = () => {
  const [[text, behind], setPair] = useState(KIT.contrast[2].pair);
  const pic = usePic();
  const ratio = contrast(COLORS[text].hex, COLORS[behind].hex);
  const level = STEPS.filter(s => ratio >= s).length;
  const pick = (which, i) => setPair(which ? [text, i] : [i, behind]);
  return (
    <>
      <Part data={KIT.colour}>
        <div className="fin-contrast">
          <div className="fin-sample" style={{ background: COLORS[behind].hex, color: COLORS[text].hex }} data-pale={flag(bright(COLORS[behind].hex) > 0.8)}>
            <p>{KIT.sample}</p>
            <p aria-live="polite">
              <b>{ratio.toFixed(1)}:1</b> {KIT.levels[level]}
            </p>
          </div>
          <div className="fin-palette">
            {KIT.sides.map((name, which) => (
              <fieldset key={name}>
                <legend>{name}</legend>
                {COLORS.map((c, i) => (
                  <label key={c.hex} title={`${c.name} ${c.hex}`}>
                    <input
                      type="radio"
                      name={`fin-${which}`}
                      checked={i === (which ? behind : text)}
                      disabled={i === (which ? text : behind)}
                      aria-label={`${c.name}, ${c.hex}`}
                      onChange={() => pick(which, i)}
                    />
                    <i style={{ background: c.hex }} />
                  </label>
                ))}
              </fieldset>
            ))}
            <ul>
              {KIT.contrast.map(c => (
                <li key={c.what}>
                  <button type="button" aria-pressed={c.pair[0] === text && c.pair[1] === behind} onClick={() => setPair(c.pair)}>
                    {c.what}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ul className="fin-colors">
          {KIT.colors.map(c => (
            <li key={c.hex}>
              <i style={{ background: c.hex }} />
              <b>{c.name}</b>
              <code>{c.hex}</code>
              <span>{c.use}</span>
            </li>
          ))}
        </ul>
      </Part>

      <Part data={{ ...KIT.parts, more: KIT.more }}>
        <ul className="fin-kit">
          {KIT.components.map(c => {
            const { src, width, height } = pic(`kit/${c.img}`);
            return (
              <li key={c.img} data-kit={c.img}>
                <img src={src} width={width} height={height} alt={c.label} loading="lazy" style={{ maxWidth: width / 1.25 }} />
                <span aria-hidden="true">{c.label}</span>
              </li>
            );
          })}
        </ul>
      </Part>
    </>
  );
};

export default Kit;
