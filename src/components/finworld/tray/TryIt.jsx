import poster from '../../../assets/finworld/walkthrough-poster.webp';
import walkthrough from '../../../assets/finworld/walkthrough.mp4';
import { TRY } from '../../../content/finworld';
import { FINWORLD } from '../../../content/prototypes';
import { Film } from '../../case/video';
import Prototype from '../../prototype/Prototype';
import { Look, Part } from './base';

const { first, live, film, title } = TRY;

const TryIt = () => (
  <>
    <Part data={first}>
      <Prototype {...FINWORLD} device="laptop" title={title} />
    </Part>

    <Part data={live} side="left">
      <div className="fin-live">
        <Look name="live" alt={live.alt} />
        <ol>
          {live.steps.map(s => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <a className="tr-button" href={live.link.to} target="_blank" rel="noopener noreferrer">
          {live.link.label}
        </a>
      </div>
    </Part>

    <Part data={film}>
      <Film src={walkthrough} poster={poster} width={1440} height={1024} label={film.label} />
    </Part>
  </>
);

export default TryIt;
