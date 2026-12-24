import finworldDashboard from '../../assets/finworld/screens/dashboard.webp';
import grubHome from '../../assets/grub-n-grab/screens/home.webp';
import grubProduct from '../../assets/grub-n-grab/screens/product.webp';
import grubSwaps from '../../assets/grub-n-grab/screens/swaps.webp';
import sylusPost from '../../assets/sylus/post-preview.webp';
import takshilaProduct from '../../assets/takshila/product-page-new.webp';
import './Screens.css';

// The real screens of a project, standing on the bottom edge of its card on the home page. They are
// placed on a stage of 812 x 560, so the picture scales as a whole.
//   at: [left, top, width] on the stage. ratio: the shape of the part to show, from the top of the
//   picture. phone: a phone screen, with rounder corners and a frame.
const SCREENS = {
  takshila: [{ src: takshilaProduct, at: [86, 176, 640], ratio: '1440 / 1240' }],
  'sylus-ai': [{ src: sylusPost, at: [86, 176, 640], ratio: '1440 / 1025' }],
  finworld: [{ src: finworldDashboard, at: [86, 176, 640], ratio: '1800 / 1280' }],
  'grub-n-grab': [
    { src: grubHome, at: [62, 216, 212], ratio: '1000 / 2164', phone: true },
    { src: grubProduct, at: [300, 176, 212], ratio: '1000 / 2164', phone: true },
    { src: grubSwaps, at: [538, 216, 212], ratio: '975 / 2113', phone: true }
  ]
};

const Screens = ({ id }) => (
  <div className="cs-scene" aria-hidden="true">
    <div>
      {SCREENS[id].map(({ src, at, ratio, phone }) => (
        <span
          key={src}
          className="cs-piece"
          style={{ '--x': at[0], '--y': at[1], '--w': at[2], aspectRatio: ratio }}
          data-phone={phone ? '' : undefined}
        >
          <img src={src} alt="" loading="lazy" />
        </span>
      ))}
    </div>
  </div>
);

export default Screens;
