import { Fragment, useEffect, useRef, useState } from 'react';

import './RevealText.css';

// Text that rises into view word by word, each word sliding up out of its own mask, the first time
// it scrolls into view. Plain strings only; screen readers get the whole text at once.
const RevealText = ({ as: Tag = 'span', text, className = '', delay = 0, step = 0.035 }) => {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = text.split(' ');
  return (
    <Tag ref={ref} className={`rv ${on ? 'is-on' : ''} ${className}`} aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={`${w}-${i}`}>
          <span className="rv-mask" aria-hidden="true">
            <span className="rv-word" style={{ transitionDelay: `${delay + i * step}s` }}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </Tag>
  );
};

export default RevealText;
