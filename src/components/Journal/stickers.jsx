// The journal's stickers: real cut-out sticker images chosen by Himanshi, kept photographic
// so they read like stickers stuck into a real book. `w` scales each one against a standard
// sticker; `ar` is its width / height.
import bouquet from '../../assets/stickers/bouquet.webp';
import camera from '../../assets/stickers/camera.webp';
import cat from '../../assets/stickers/cat.webp';
import eye from '../../assets/stickers/eye.webp';
import hearts from '../../assets/stickers/hearts.webp';
import note from '../../assets/stickers/note.webp';
import pin from '../../assets/stickers/pin.webp';
import stamp from '../../assets/stickers/stamp.webp';
import star from '../../assets/stickers/star.webp';
import story from '../../assets/stickers/story.webp';
import vinyl from '../../assets/stickers/vinyl.webp';
import youcan from '../../assets/stickers/youcan.webp';

const img = (src, label) => <img src={src} alt={label} draggable="false" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain' }} />;

const LIST = {
  bouquet: ['Daisy bouquet', bouquet, 1.1, 0.62],
  story: ['Story of my life', story, 1.6, 1.46],
  camera: ['Camera', camera, 1.3, 1.26],
  cat: ['Cat with tulips', cat, 1.3, 1.32],
  stamp: ['Heart stamp', stamp, 1, 1.01],
  hearts: ['Paper hearts', hearts, 1, 0.88],
  note: ['You got this', note, 0.95, 0.78],
  youcan: ['You can and you will', youcan, 1.15, 0.98],
  eye: ['Evil eye', eye, 0.85, 0.99],
  vinyl: ['Vinyl record', vinyl, 1, 1],
  star: ['Chrome star', star, 0.85, 1.05],
  pin: ['Push pin', pin, 0.7, 0.83]
};

export const STICKERS = Object.fromEntries(
  Object.entries(LIST).map(([k, [label, src, w, ar]]) => [k, { label, src, w, ar, svg: img(src, label) }])
);

export const STICKER_KEYS = Object.keys(STICKERS);
