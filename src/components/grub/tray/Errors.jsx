import { useState } from 'react';

import { DESIGN } from '../../../content/grubngrab';
import { Choice, Panel, Part, Phone, Tabs, View } from './base';

const { errors } = DESIGN;

// The message on each screen.
const CLOSE = {
  'err-roll': [84, 660, 832, 260],
  'err-college': [84, 902, 832, 270],
  'err-3': [84, 640, 832, 510],
  'err-size': [84, 1200, 832, 510],
  'err-failed': [84, 940, 832, 550],
  'err-rejected': [60, 930, 880, 560]
};

const Errors = () => {
  const [at, setAt] = useState(0);
  const error = errors.items[at];
  return (
    <Part id={errors.id} data={errors}>
      <div className="grub-errors">
        <Tabs id="errors" label={errors.label} items={errors.items} at={at} onPick={setAt} upright>
          {e => (
            <>
              <b>{e.name}</b>
              <span>{e.text}</span>
            </>
          )}
        </Tabs>
        <Panel id="errors" at={at}>
          <Phone screens={errors.items.map(e => ({ id: `screens/${e.id}`, alt: `${e.name}: ${e.text}` }))} at={at} />
          <View key={error.id} name={`screens/${error.id}`} box={CLOSE[error.id]} />
        </Panel>
      </div>
      <Choice data={errors.choice} />
    </Part>
  );
};

export default Errors;
