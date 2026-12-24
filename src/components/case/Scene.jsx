import { cropped, pictures } from './images';
import './Scene.css';

// A project in one picture: the main screen, and the part of the product its headline talks about,
// enlarged in front of it. Everything is placed on one stage, so it scales as a whole.
// pieces: opens the case study, and stands for the project in "More projects".
//   at: [left, top, width] on a stage of 1080 × 620. small: the same on the 600 × 480 stage of narrow
//   windows.
// standing: the project on the home page, with its screens standing on the bottom edge of the card.
//   at: [left, top, width] on a stage of 812 × 560. 'thumb-back' and 'thumb-device' both fill
//   the card: the background, and the device in front of it with nothing around it.
//   zoom: this piece grows a little when the card is hovered, from this point.
//   From Unsplash: the hands in Earnings Season Desk's (photo-1577097448019-f2c490de57b3) and the
//   laptops in Finworld's (photo-1785245560617-d1ece651e966) and Sylus AI's (photo-1770048792336-e2ca27785b12).
//   Takshila's is a picture the owner supplied, widened to the left.
//   'thumb-cards' go in front: the small cards in Sylus AI's, the logo in Takshila's.
// Both:
//   box: the part of the picture to show, [x, y, width, height] in its own pixels.
//   lift: in front of the main screen. phone: a phone screen, with rounder corners. flush: square corners.
const SCENES = {
  takshila: {
    from: 'takshila',
    pieces: [
      { pic: 'hero-chain', at: [-150, -250, 760], small: [-110, -170, 520], flush: true },
      { pic: 'product-page-new', box: [0, 0, 1440, 1240], at: [420, 0, 760], small: [220, 0, 560], flush: true },
      { pic: 'screen-ask-first', box: [227, 166, 640, 344], at: [56, 340, 480], small: [24, 250, 400], lift: true }
    ],
    standing: [
      { pic: 'thumb-device', at: [0, 0, 812], flush: true, zoom: '82% 43%' },
      { pic: 'thumb-cards', at: [0, 0, 812], flush: true }
    ]
  },
  finworld: {
    from: 'finworld',
    pieces: [
      { pic: 'screens/dashboard', box: [400, 88, 1400, 1192], at: [300, 56, 840], small: [150, 40, 620] },
      { pic: 'screens/preview', box: [440, 430, 780, 480], at: [40, 290, 460], small: [24, 230, 360], lift: true }
    ],
    standing: [
      { pic: 'thumb-back', at: [0, 0, 812], flush: true },
      { pic: 'thumb-device', at: [0, 0, 812], flush: true, zoom: '55% 62%' }
    ]
  },
  'earnings-desk': {
    from: 'earnings-desk',
    pieces: [
      { pic: 'board', box: [320, 64, 1680, 1186], at: [220, 56, 900], small: [110, 40, 720] },
      { pic: 'numbers', box: [396, 738, 876, 436], at: [40, 300, 560], small: [24, 220, 460], lift: true }
    ],
    standing: [
      { pic: 'thumb-back', at: [0, 0, 812], flush: true },
      { pic: 'thumb-device', at: [0, 0, 812], flush: true, zoom: '50% 65%' }
    ]
  },
  'sylus-ai': {
    from: 'sylus',
    pieces: [
      { pic: 'dashboard', box: [0, 0, 1440, 1025], at: [180, 48, 900], small: [100, 40, 640] },
      { pic: 'brand-vibe', box: [190, 262, 984, 532], at: [40, 280, 540], small: [24, 230, 420], lift: true },
      { pic: 'post-preview', box: [584, 256, 480, 720], at: [760, 150, 280], small: [400, 110, 180], lift: true }
    ],
    standing: [
      { pic: 'thumb-back', at: [0, 0, 812], flush: true },
      { pic: 'thumb-device', at: [0, 0, 812], flush: true, zoom: '50% 92%' },
      { pic: 'thumb-cards', at: [0, 0, 812], flush: true }
    ]
  },
  'grub-n-grab': {
    from: 'grub-n-grab',
    pieces: [
      { pic: 'screens/home', at: [408, 48, 264], small: [24, 40, 200], phone: true },
      { pic: 'screens/product', box: [0, 0, 1000, 2164], at: [112, 96, 264], small: [240, 72, 200], phone: true },
      { pic: 'screens/swaps', at: [704, 96, 264], small: [456, 40, 200], phone: true },
      { pic: 'screens/product', box: [64, 1372, 872, 270], at: [56, 400, 400], small: [152, 312, 376], lift: true }
    ],
    standing: [
      { pic: 'thumb-back', at: [0, 0, 812], flush: true },
      { pic: 'thumb-device', at: [0, 0, 812], flush: true, zoom: '50% 45%' }
    ]
  }
};

const Piece = ({ pic, box, at, small = at, lift, phone, flush, zoom, lazy }) => {
  const part = box || [0, 0, pic.width, pic.height];
  return (
    <span
      className="cs-piece"
      style={{
        '--wide-x': at[0],
        '--wide-y': at[1],
        '--wide-w': at[2],
        '--small-x': small[0],
        '--small-y': small[1],
        '--small-w': small[2],
        aspectRatio: `${part[2]} / ${part[3]}`,
        transformOrigin: zoom
      }}
      data-lift={lift ? '' : undefined}
      data-phone={phone ? '' : undefined}
      data-flush={flush ? '' : undefined}
      data-zoom={zoom ? '' : undefined}
    >
      <img src={pic.src} alt="" loading={lazy ? 'lazy' : undefined} style={cropped(pic, part)} />
    </span>
  );
};

// alt: leave it out where the words beside the picture say the same.
const Scene = ({ id, alt, standing }) => {
  const scene = SCENES[id];
  const pieces = standing ? scene.standing : scene.pieces;
  const pic = pictures(scene.from);
  const said = alt ? { role: 'img', 'aria-label': alt } : { 'aria-hidden': true };
  return (
    <div className="cs-scene" data-standing={standing ? '' : undefined} {...said}>
      <div>
        {pieces.map((p, i) => (
          <Piece key={i} {...p} pic={pic(p.pic)} lazy={!alt} />
        ))}
      </div>
    </div>
  );
};

export default Scene;
