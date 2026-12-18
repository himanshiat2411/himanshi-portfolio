import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import photoDoorway from '../assets/about-photo-doorway.webp';
import photo from '../assets/about-photo.webp';
import LinkedInPosts from '../components/LinkedInPosts/LinkedInPosts';
import Journal from '../components/Journal/Journal';
import './About.css';

// The two prints beside the intro; the first starts in front. `focus` is the crop within the frame.
const PRINTS = [
  { src: photo, focus: 'center bottom' },
  { src: photoDoorway, focus: 'center 70%' }
];

// Each photo sits in a Figma-style selection: an outline with square corner handles. The front one
// also gets the frame's name above its top-left corner, the Dev Mode icon top-right, and its size
// below the bottom edge.
const SelectionFrame = ({ front }) => {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    if (!front) return undefined;
    const print = ref.current.parentElement;
    const ro = new ResizeObserver(() => setSize([print.offsetWidth, print.offsetHeight]));
    ro.observe(print);
    return () => ro.disconnect();
  }, [front]);

  return (
    <span ref={ref} className="sel" aria-hidden="true">
      {['tl', 'tr', 'bl', 'br'].map(k => (
        <span key={k} className="sel-dot" data-at={k} />
      ))}
      {front && (
        <>
          <span className="sel-name">Himanshi</span>
          <svg className="sel-dev" viewBox="0 0 24 24">
            <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
          </svg>
          {size && (
            <span className="sel-size">
              {size[0]} × {size[1]} Hug
            </span>
          )}
        </>
      )}
    </span>
  );
};

// Clicking (or pressing Enter/Space on) the print behind shuffles it to the front:
// it slides out to the right, rises over the other one and settles in the front spot.
const PhotoStack = () => {
  const [front, setFront] = useState(0);
  const [rising, setRising] = useState(null);

  // Unlock even if animationend never fires (e.g. the tab was hidden mid-shuffle).
  useEffect(() => {
    if (rising === null) return undefined;
    const id = setTimeout(() => setRising(null), 900);
    return () => clearTimeout(id);
  }, [rising]);

  const bringForward = index => {
    if (index === front || rising !== null) return;
    setFront(index);
    if (!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setRising(index);
  };

  return (
    <div className="about-photo">
      {PRINTS.map((print, i) => {
        const isBack = i !== front;
        return (
          <div
            key={print.src}
            className="about-print"
            data-role={isBack ? 'back' : 'front'}
            data-motion={rising === null ? undefined : i === rising ? 'rise' : 'sink'}
            onAnimationEnd={() => setRising(null)}
            onClick={isBack ? () => bringForward(i) : undefined}
            onKeyDown={
              isBack
                ? e => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      bringForward(i);
                    }
                  }
                : undefined
            }
            role={isBack ? 'button' : undefined}
            tabIndex={isBack ? 0 : undefined}
            aria-label={isBack ? 'Bring the other photo to the front' : undefined}
          >
            <span className="about-print-img">
              <img
                src={print.src}
                fetchPriority="high"
                alt=""
                style={{ objectPosition: print.focus }}
              />
            </span>
            <SelectionFrame front={!isBack} />
          </div>
        );
      })}
    </div>
  );
};

// Newest first; `to` links the company to its case study.
const EXPERIENCE = [
  { role: 'Product Designer', company: 'Takshila', dates: 'May 2026 – Present', to: '/work/takshila' },
  { role: 'UI/UX Designer', company: 'Sylus AI', dates: 'Jun 2026 – Jul 2026', to: '/work/sylus-ai' }
];

const EDUCATION = [
  { degree: 'M.Des, Interaction Design', school: 'Delhi Technological University (DTU)', year: 'Graduating 2027' },
  { degree: 'B.Tech, Chemical Engineering', school: 'National Institute of Technology (NIT) Agartala', year: '2025' }
];

// Gallery photos (src/assets/gallery). `height` is the tile height the grid uses (it halves
// it); varied heights give the masonry its rhythm, and tiles crop to fill. Clicking opens the photo.
const photos = import.meta.glob('../assets/gallery/*.webp', { eager: true, import: 'default' });
const galleryPhoto = n => photos[`../assets/gallery/${n}.webp`];
const GALLERY = [
  { n: '01', height: 860, alt: 'A hand holding a carved leather notebook on a market street' },
  { n: '02', height: 640, alt: 'A café lit up at night under a deep blue sky' },
  { n: '03', height: 820, alt: 'Looking up at ornate palace balconies against a blue sky' },
  { n: '04', height: 700, alt: 'Snow-capped mountains above a green valley' },
  { n: '05', height: 760, alt: 'A phone capturing the sunset over fort walls' },
  { n: '06', height: 700, alt: 'A lit-up building on a busy street at night' },
  { n: '07', height: 760, alt: 'A tower of string lights by the sea at dusk' },
  { n: '08', height: 820, alt: 'Birds circling a golden fort in a blue sky' },
  { n: '09', height: 620, alt: 'A golden fort town seen from above' },
  { n: '10', height: 700, alt: 'Colourful textiles hung along a stone wall' },
  { n: '11', height: 640, alt: 'A camel resting on desert sand' },
  { n: '12', height: 760, alt: 'A colourful temple tower against the sky' },
  { n: '13', height: 820, alt: 'On stage at Kalarambh, the art fest' },
  { n: '14', height: 640, alt: 'Superhero silhouette wall at the Asgard Gallery' },
  { n: '15', height: 640, alt: 'The team on stage at Kalarambh holding painted plates' },
  { n: '16', height: 700, alt: 'A Starry Night mural above the Cosmo Canvas sign' }
].map(({ n, height, alt }) => ({ id: n, img: galleryPhoto(n), url: galleryPhoto(n), height, alt }));

// Every tile shares one 3:4 shape so the 16 photos sit in even rows of four.
// The lightbox still opens each photo at its real shape.
const LANDSCAPE = new Set(['14', '15', '16']);
const MASONRY = GALLERY.map(g => ({ id: g.id, img: g.img, alt: g.alt, width: 600, height: 800, lightboxAspect: LANDSCAPE.has(g.id) ? 0.75 : 1000 / 750 }));

// The story on each journal print: where it was, and what happened.
const CAPTIONS = {"01": ["Udaipur", "On the streets of Udaipur with a handmade diary. Where this journal began"], "02": ["Goa", "Café lights in Goa"], "03": ["Jodhpur", "Mehrangarh Fort, looking up"], "04": ["The mountains", "Snow peaks over a green valley"], "05": ["Rajasthan", "Sunset over the fort walls"], "06": ["Udaipur", "A street lit up at night"], "07": ["By the sea", "String lights at dusk"], "08": ["Jaisalmer", "Birds over the golden fort"], "09": ["Jaisalmer", "The fort town from above"], "10": ["Jaisalmer", "Textiles along a stone wall"], "11": ["Jaisalmer", "A camel resting on the sand"], "12": ["Hyderabad", "A temple tower, all colour"], "13": ["Kalarambh", "On stage, handing over the Fine Arts Club vice presidentship"], "14": ["Asgard Gallery", "I designed the whole theme of our art exhibition"], "15": ["Kalarambh", "The team and our painted plates"], "16": ["Cosmo Canvas", "Starry Night. Another exhibition theme I designed"]};
// Newer photos for the journal only (jpg, kept out of the old grid).
const journalJpg = import.meta.glob('../assets/gallery/*.jpg', { eager: true, import: 'default' });
const MORE = [
  { id: '17', alt: 'Himanshi holding her degree outside the NIT Agartala building', tall: true, place: 'NIT Agartala, 2025', caption: 'Degree in hand. Chemical engineering, done' },
  { id: '18', alt: 'The M.Des 2025 batch in black shirts, posing on a stage', place: 'DTU, M.Des 2025', caption: 'My batch. The new journey starts here' },
  { id: '19', alt: 'Department of Design sign at Delhi Technological University', tall: true, place: 'Delhi Technological University', caption: 'Department of Design, where I’m doing my master’s' },
  { id: '20', alt: 'An orange sunset under dark clouds over tree silhouettes', tall: true, place: 'Evenings', caption: 'A sky I could look at all day' }
].map(m => ({ ...m, img: journalJpg[`../assets/gallery/${m.id}.jpg`] }));
const JOURNAL_PHOTOS = [...GALLERY.map(g => ({ id: g.id, img: g.img, alt: g.alt, place: CAPTIONS[g.id][0], caption: CAPTIONS[g.id][1] })), ...MORE];

// The journal's pages: each holds two photos under a handwritten title.
const JOURNAL_PAGES = [
  { title: 'Udaipur', ids: ['01', '06'] },
  { title: 'Little things I like looking at', ids: ['02', '20'] },
  { title: 'Forts of Rajasthan', ids: ['03', '05'] },
  { title: 'Hills and the sea', ids: ['04', '07'] },
  { title: 'Jaisalmer', ids: ['08', '09'] },
  { title: 'Jaisalmer, still', ids: ['10', '11'] },
  { title: 'NIT Agartala & the Fine Arts Club', ids: ['17', '13'] },
  { title: 'Exhibitions I designed', ids: ['14', '15'] },
  { title: 'Starry nights & temple towers', ids: ['16', '12'] },
  { title: 'A new journey: M.Des at DTU', ids: ['18', '19'] }
];

// Mount the gallery only once it scrolls into view, so its entrance animation is seen.
const useInView = () => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, inView];
};

// Phones get the masonry grid; the photo tunnel is for larger screens.
const useIsPhone = () => {
  const query = '(max-width: 760px)';
  const [phone, setPhone] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setPhone(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return phone;
};

const About = () => {
  const isPhone = useIsPhone();

  useEffect(() => {
    const previous = document.title;
    document.title = 'About - Himanshi';
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <>
      <section className="about-hero">
        <div className="about-hero-inner container">
          <div className="about-text">
            <div className="about-heading">
              <h1 className="about-title">
                I see stories
                <br />
                <em>in small details</em>
              </h1>
              <p className="about-script">And i design experience around them</p>
            </div>
            <div className="about-bio">
              <p>
                I'm Himanshi - a Product Designer and UX Researcher with an engineering background. I like stepping into
                messy, unclear problems, asking the right questions, and slowly shaping them into something simple and easy
                to use.
              </p>
              <p>
                A lot of how I design comes from empathy. I don't just want to know what people do - I want to know why.
                That usually means going deep into research and behavior, then turning what I learn into experiences that
                feel natural and human.
              </p>
            </div>
          </div>

          <PhotoStack />
        </div>
      </section>

      <section className="about-section" id="experience">
        <div className="container">
          <h2 className="about-eyebrow">Experience</h2>
          <ol className="edu-list">
            {EXPERIENCE.map((item, i) => (
              <li key={item.company} className="edu-row">
                <span className="edu-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="edu-degree">{item.role}</span>
                <span className="edu-school">
                  {item.to ? (
                    <Link to={item.to} className="exp-link">
                      {item.company} <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    item.company
                  )}
                </span>
                <span className="edu-year">{item.dates}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-section" id="education">
        <div className="container">
          <h2 className="about-eyebrow">Education</h2>
          <ol className="edu-list">
            {EDUCATION.map((item, i) => (
              <li key={item.school} className="edu-row">
                <span className="edu-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="edu-degree">{item.degree}</span>
                <span className="edu-school">{item.school}</span>
                <span className="edu-year">{item.year}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="about-section" id="posts">
        <div className="container">
          <h2 className="about-eyebrow">From my LinkedIn</h2>
          <LinkedInPosts />
        </div>
      </section>

      <section className="about-section about-gallery" id="gallery">
        <div className="container">
          <h2 className="about-eyebrow">Beside design, you will find me here</h2>
          <div className="about-gallery-grid">
            <Journal photos={JOURNAL_PHOTOS} pages={JOURNAL_PAGES} />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
