import { useState } from 'react';

import { KIT } from '../../../content/grubngrab';
import { flag, Part, Tag, View } from './base';
import Nav from './Nav';

const { colors, parts } = KIT;

const Colors = () => (
  <Part data={colors}>
    <ul className="grub-colors">
      {colors.items.map((c, i) => (
        <li key={c.hex} style={{ '--paper': c.hex, '--i': i }} data-light={flag(c.light)}>
          <Tag note={c.name}>{c.hex}</Tag>
          <p>{c.use}</p>
        </li>
      ))}
    </ul>
    <dl className="grub-contrast">
      {colors.contrast.map(c => (
        <div key={c.what}>
          <dt>
            <span style={{ color: c.pair[0], background: c.pair[1] }}>Aa</span>
            {c.what}
          </dt>
          <dd>
            <b>{c.ratio}</b> {c.result}
          </dd>
        </div>
      ))}
    </dl>
  </Part>
);

const { nav, field, condition, card, search } = parts;

const Menu = () => {
  const [at, setAt] = useState(0);
  return <Nav at={at} onPick={setAt} />;
};

// The roll number field, with the check from the app: two digits, two letters, two digits.
const RIGHT = /^\d{2}\/[A-Z]{2}\/\d{2}$/;

const Roll = () => {
  const [value, setValue] = useState(field.bad);
  const [checked, setChecked] = useState(true);
  const bad = checked && !RIGHT.test(value);
  return (
    <form
      noValidate
      onSubmit={e => {
        e.preventDefault();
        setChecked(true);
      }}
    >
      <label htmlFor="grub-roll">{field.label}</label>
      <input
        id="grub-roll"
        value={value}
        placeholder={field.hint}
        autoComplete="off"
        spellCheck="false"
        aria-invalid={bad}
        aria-describedby="grub-roll-says"
        onChange={e => {
          setValue(e.target.value.toUpperCase());
          setChecked(false);
        }}
      />
      <p id="grub-roll-says" role="status">
        {bad && (
          <>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <circle cx="8" cy="8" r="8" />
              <path d="M8 4v4.6M8 11.4v.1" />
            </svg>
            {field.error}
          </>
        )}
      </p>
      <button type="submit">{field.action}</button>
    </form>
  );
};

const Condition = () => (
  <fieldset>
    <legend>{condition.label}</legend>
    {condition.items.map(c => (
      <label key={c}>
        <input type="radio" name="grub-condition" defaultChecked={c === 'Good'} />
        <span>{c}</span>
      </label>
    ))}
  </fieldset>
);

const Parts = () => (
  <Part data={parts}>
    <div className="grub-kit">
      <section data-part="nav">
        <h4>{nav.name}</h4>
        <Menu />
      </section>
      <section data-part="card">
        <h4>{card.name}</h4>
        <View name="kit/product-card" alt={card.alt} />
      </section>
      <section data-part="field">
        <h4>{field.name}</h4>
        <Roll />
      </section>
      <section data-part="condition">
        <h4>{condition.name}</h4>
        <Condition />
      </section>
      <section data-part="search">
        <h4>{search.name}</h4>
        <View name="kit/search-bar" alt={search.alt} />
      </section>
    </div>
  </Part>
);

const Kit = () => (
  <>
    <Colors />
    <Parts />
  </>
);

export default Kit;
