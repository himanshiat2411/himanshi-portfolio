import preview from '../../../assets/grub-n-grab/videos/2.mp4';
import { TRY } from '../../../content/grubngrab';
import { GRUB } from '../../../content/prototypes';
import { Clip } from '../../case/video';
import Prototype from '../../prototype/Prototype';
import { Part } from './base';

const TryIt = () => (
  <>
    <div className="tr-part grub-try">
      <Prototype {...GRUB} device="phone" title={TRY.title} />
    </div>
    <Part data={TRY.clip}>
      <Clip src={preview} width={1921} height={1048} label={TRY.clip.label} />
    </Part>
  </>
);

export default TryIt;
