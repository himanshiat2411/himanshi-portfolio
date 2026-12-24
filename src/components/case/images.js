// The pictures of the case studies and project cards by project and name, with its real size in pixels, so pages never jump
// while pictures load. Usage: const pic = pictures('takshila'); pic('shop-page-top') gives
// { src, width, height }. A new picture needs a line here.
const files = import.meta.glob(
  [
    '../../assets/earnings-desk/**/*.webp',
    '../../assets/takshila/hero-chain.webp',
    '../../assets/takshila/product-page-new.webp',
    '../../assets/takshila/screen-ask-first.webp',
    '../../assets/finworld/screens/dashboard.webp',
    '../../assets/finworld/screens/preview.webp',
    '../../assets/sylus/brand-vibe.webp',
    '../../assets/sylus/dashboard.webp',
    '../../assets/sylus/post-preview.webp',
    '../../assets/grub-n-grab/screens/home.webp',
    '../../assets/grub-n-grab/screens/product.webp',
    '../../assets/grub-n-grab/screens/swaps.webp'
  ],
  { eager: true, import: 'default' }
);

const SIZES = {
  'takshila': {
    'hero-chain': [1113, 1638],
    'product-page-new': [1440, 3375],
    'screen-ask-first': [1423, 800]
  },
  'finworld': {
    'screens/dashboard': [1800, 1280],
    'screens/preview': [1800, 1280]
  },
  'earnings-desk': {
    'assign': [2000, 1250],
    'board': [2000, 1250],
    'board-reader': [2000, 1250],
    'correct': [2000, 1250],
    'desk': [2000, 1250],
    'iterations/board-1': [1440, 900],
    'iterations/board-2': [1440, 900],
    'iterations/board-3': [1440, 900],
    'locked': [2000, 1250],
    'numbers': [2000, 1250],
    'overview': [2000, 1250],
    'publish': [2000, 1250],
    'story/tools': [1200, 900],
    'story/unchecked': [1200, 900],
    'team': [2000, 1250],
    'verified': [2000, 1250],
    'version-1': [1600, 1000],
    'version-2': [1600, 1000],
    'version-3': [1600, 1000],
    'views': [2000, 1250]
  },
  'grub-n-grab': {
    'screens/home': [1000, 2164],
    'screens/product': [1000, 3044],
    'screens/swaps': [975, 2113]
  },
  'sylus': {
    'brand-vibe': [1363, 944],
    'dashboard': [1440, 1025],
    'post-preview': [1440, 1025]
  }
};

// The style that shows one part of a picture in a box of the same shape. A taller box shows more of the
// picture under it. box: [x, y, width, height] in the picture's own pixels.
export const cropped = ({ width }, [x, y, w]) => ({
  width: `${(width / w) * 100}%`,
  top: 0,
  left: `${(-x / w) * 100}%`,
  marginTop: `${(-y / w) * 100}%`
});

// The style of a ring around one thing in that part. Both are measured in the picture's own pixels.
export const ringed = ([x, y, w, h], [boxX, boxY, boxWidth]) => ({
  top: 0,
  left: `${((x - boxX) / boxWidth) * 100}%`,
  width: `${(w / boxWidth) * 100}%`,
  marginTop: `${((y - boxY) / boxWidth) * 100}%`,
  aspectRatio: `${w} / ${h}`
});

export const pictures = project => name => {
  const [width, height] = SIZES[project][name];
  return { src: files[`../../assets/${project}/${name}.webp`], width, height };
};
