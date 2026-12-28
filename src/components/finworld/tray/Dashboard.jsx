import { useId, useState } from 'react';

import { DESIGN } from '../../../content/finworld';
import { Choice, INPUTS, model, money, Part, plain, Plus } from './base';
import { Shown } from './Shown';

const { dashboard } = DESIGN;
const { play, screen } = dashboard;

const Input = ({ data, value, onChange }) => {
  const id = useId();
  const said = data.percent ? `${value}%` : data.count ? plain(value) : money(value);
  return (
    <div className="fin-input">
      <label htmlFor={id}>{data.name}</label>
      <output htmlFor={id}>{said}</output>
      <input
        id={id}
        type="range"
        min={data.min}
        max={data.max}
        step={data.step}
        value={value}
        aria-valuetext={said}
        style={{ '--at': (value - data.min) / (data.max - data.min) }}
        onChange={e => onChange(Number(e.target.value))}
      />
    </div>
  );
};

// A dashboard to play with: the answer comes first, and the inputs only an expert needs are folded away.
const Play = () => {
  const [inputs, setInputs] = useState(INPUTS);
  const { revenue, costs, net } = model(inputs);
  const set = id => v => setInputs(old => ({ ...old, [id]: v }));
  const most = Math.max(revenue, costs, 9000000);
  const [before, after] = (net >= 0 ? play.yes : play.no).split('{n}');
  return (
    <div className="fin-play">
      <div className="fin-inputs">
        {play.inputs.map(i => (
          <Input key={i.id} data={i} value={inputs[i.id]} onChange={set(i.id)} />
        ))}
        <details>
          <summary>
            {play.fold}
            <Plus />
          </summary>
          {play.advanced.map(i => (
            <Input key={i.id} data={i} value={inputs[i.id]} onChange={set(i.id)} />
          ))}
        </details>
      </div>
      <div className="fin-answer">
        <p>{play.question}</p>
        <p aria-live="polite">
          {before}
          <b>{money(Math.abs(net))}</b>
          {after}
        </p>
        <dl>
          {Object.entries({ revenue, costs, net }).map(([id, v]) => (
            <div key={id} data-bar={id} data-minus={v < 0 ? '' : undefined}>
              <dt>{play.bars[id]}</dt>
              <dd>{money(v)}</dd>
              <i aria-hidden="true" style={{ '--v': Math.abs(v) / most }} />
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

// Where on the screen each note belongs.
const SPOTS = [
  [440, 168, 1330, 360],
  [84, 170, 320, 980]
];

const Dashboard = () => (
  <Part id={dashboard.id} data={dashboard}>
    <Play />
    <Shown name={`screens/${screen.id}`} alt={`${screen.name}: ${screen.text}`} notes={dashboard.notes} spots={SPOTS} />
    <Choice data={dashboard.decision} />
  </Part>
);

export default Dashboard;
