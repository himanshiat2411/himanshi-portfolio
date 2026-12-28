import { useState } from 'react';

import { SYLUS } from '../../../content/prototypes';
import { TRY } from '../../../content/sylus';
import { Clip } from '../../case/video';
import Prototype from '../../prototype/Prototype';
import { Panel, Part, Tabs } from './base';

const files = import.meta.glob('../../../assets/sylus/video/*.mp4', { eager: true, import: 'default' });
const { clips, first } = TRY;

// One player for the five recordings.
const Recordings = () => {
  const [at, setAt] = useState(0);
  const clip = clips.items[at];
  return (
    <Part data={clips}>
      <div className="syl-clips">
        <Tabs id="clips" label={clips.name} items={clips.items} at={at} onPick={setAt}>
          {c => c.name}
        </Tabs>
        <Panel id="clips" at={at}>
          <Clip key={clip.id} src={files[`../../../assets/sylus/video/${clip.id}.mp4`]} width={1600} height={1000} label={`${clip.name}: ${clip.text}`} />
          <p>{clip.text}</p>
        </Panel>
      </div>
    </Part>
  );
};

const TryIt = () => (
  <>
    <Part data={first}>
      <div className="syl-try">
        <Prototype {...SYLUS} device="laptop" title={TRY.title} />
      </div>
    </Part>
    <Recordings />
  </>
);

export default TryIt;
