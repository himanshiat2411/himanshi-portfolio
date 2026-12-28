import { useState } from 'react';

import { DESIGN } from '../../../content/grubngrab';
import { Choice, Drag, Panel, Part, Photo, Tabs, Tag } from './base';

const { offer } = DESIGN;
const OWN = offer.prices.length - 1;
const LOW = 100;
const HIGH = parseInt(offer.listed.slice(1), 10);

// The offer from the app. What is picked goes on the tag.
const Offer = () => {
  const [at, setAt] = useState(1);
  const [own, setOwn] = useState(220);
  const price = at === OWN ? `₹${own}` : offer.prices[at].name;
  return (
    <Part id={offer.id} data={offer}>
      <div className="grub-offer">
        <Panel id="offer" at={at}>
          <Photo name="items/shirt" alt={offer.thing} />
          <Tag note={offer.note} turn={at}>
            {price}
          </Tag>
        </Panel>
        <div>
          <p>
            <b>{offer.thing}</b> {offer.listed}
          </p>
          <Tabs id="offer" label={offer.label} items={offer.prices} at={at} onPick={setAt}>
            {p => (
              <>
                <b>{p.name}</b>
                {p.note && <small>{p.note}</small>}
              </>
            )}
          </Tabs>
          <div className="grub-own" data-on={at === OWN ? '' : undefined} style={{ '--to': (own - LOW) / (HIGH - LOW) }}>
            <i />
            <Drag label={offer.own} min={LOW} max={HIGH} step="10" value={own} said={`₹${own}`} onStart={() => setAt(OWN)} onChange={setOwn} />
          </div>
        </div>
      </div>
      <Choice data={offer.choice} />
    </Part>
  );
};

export default Offer;
