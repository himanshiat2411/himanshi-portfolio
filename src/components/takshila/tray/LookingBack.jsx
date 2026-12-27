import { LOOKING_BACK } from '../../../content/takshila';
import Sign from '../../case/Sign';
import { Look, Part } from './base';
import './outcome.css';

const PHOTOS = { team: 'team-fun-day', call: 'goodbye-call' };

const LookingBack = () => {
  const { reflection, journey } = LOOKING_BACK;
  return (
    <>
      <Part id="looking-back-1" data={reflection}>
        <div className="tak-learned">
          {reflection.columns.map(c => (
            <div key={c.heading}>
              <h4>
                <Sign name={c.sign} />
                {c.heading}
              </h4>
              <ul>
                {c.items.map(i => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Part>
      <Part id="looking-back-2" data={journey}>
        <div className="tak-photos">
          {journey.photos.map(p => (
            <Look key={p.id} name={PHOTOS[p.id]} alt={p.alt} />
          ))}
        </div>
      </Part>
    </>
  );
};

export default LookingBack;
