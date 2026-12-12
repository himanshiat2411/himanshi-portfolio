import './UiKit.css';

const RESULT = {
  pass: 'Pass',
  large: 'Large text only',
  fail: 'Fails',
};

// The UI kit for a case study: brand colours, real components cropped from the final screens, and the
// accessibility checks run on them (contrast measured on the exports, targets, not-colour-alone).
const UiKit = ({ id, className = '', title = 'UI kit', kit }) => (
  <section id={id} className={`uk ${className}`}>
    <p className="uk-label">UI kit</p>
    <h2>{title}</h2>
    <p className="uk-intro">{kit.intro}</p>

    <h3 className="uk-sub">Colours</h3>
    <ul className="uk-colors">
      {kit.colors.map((c) => (
        <li key={c.hex}>
          <span className="uk-chip" style={{ background: c.hex }} aria-hidden="true" />
          <strong>{c.name}</strong>
          <code>{c.hex}</code>
          <span>{c.use}</span>
        </li>
      ))}
    </ul>

    <h3 className="uk-sub">Components</h3>
    <ul className="uk-grid">
      {kit.components.map((it) => (
        <li key={it.label}>
          <div className="uk-stage">
            <img src={it.img} alt={it.label} loading="lazy" />
          </div>
          <p className="uk-name">{it.label}</p>
        </li>
      ))}
    </ul>

    <div className="uk-a11y">
      <h3 className="uk-sub">Accessibility</h3>
      <p className="uk-a11y-intro">Contrast measured on the exported screens against WCAG 2.2 AA: 4.5:1 for text, 3:1 for large text.</p>
      <div className="uk-table" role="table" aria-label="Contrast checks">
        <div className="uk-row uk-head" role="row">
          <span role="columnheader">Pair</span>
          <span role="columnheader">Ratio</span>
          <span role="columnheader">Result</span>
          <span role="columnheader">What it means</span>
        </div>
        {kit.a11y.contrast.map((c) => (
          <div className="uk-row" role="row" key={c.what}>
            <span role="cell" className="uk-pair">
              <span className="uk-sample" style={{ color: c.pair[0], background: c.pair[1] }} aria-hidden="true">
                Aa
              </span>
              {c.what}
            </span>
            <span role="cell" className="uk-ratio">{c.ratio}</span>
            <span role="cell">
              <span className={`uk-result is-${c.result}`}>{RESULT[c.result]}</span>
            </span>
            <span role="cell" className="uk-mean">{c.note}</span>
          </div>
        ))}
      </div>
      <ul className="uk-notes">
        {kit.a11y.notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  </section>
);

export default UiKit;
