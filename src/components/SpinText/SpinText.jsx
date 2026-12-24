import { useEffect, useRef } from 'react';
import './SpinText.css';

// Words whose letters spin like the reels of a lottery machine when someone points at the link or button
// around them, or reaches it with the keyboard. They stop one after the other, from the left, on the same
// words again. Nothing moves with reduced motion.
const TURNS = 5;
const FIRST = 420;
const STEP = 32;
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// The letters that run past: others from the same words, so a reel never shows an odd sign.
const passing = (letters, i) => Array.from({ length: TURNS }, (_, n) => letters[(i * 5 + n * 7 + 3) % letters.length]);

const SpinText = ({ children: text }) => {
  const ref = useRef(null);

  useEffect(() => {
    const button = ref.current.closest('a, button');
    if (!button) return undefined;
    let running = [];
    const spin = () => {
      if (running.some(a => a.playState === 'running')) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      running = [...ref.current.querySelectorAll('.spin-reel')].map((reel, i) =>
        reel.animate(
          { transform: ['translateY(0)', `translateY(${(-100 * (TURNS + 1)) / (TURNS + 2)}%)`] },
          { duration: FIRST + i * STEP, easing: EASE }
        )
      );
    };
    const onEnter = e => e.pointerType !== 'touch' && spin();
    const onFocus = () => button.matches(':focus-visible') && spin();
    button.addEventListener('pointerenter', onEnter);
    button.addEventListener('focus', onFocus);
    return () => {
      button.removeEventListener('pointerenter', onEnter);
      button.removeEventListener('focus', onFocus);
      running.forEach(a => a.cancel());
    };
  }, []);

  const letters = [...text.replace(/\s/g, '').toLowerCase()];
  let at = -1;
  return (
    <span ref={ref} className="spin">
      <span className="spin-words">{text}</span>
      {text.split(' ').map((word, w) => (
        <span key={w} className="spin-word" aria-hidden="true">
          {[...word].map((letter, l) => {
            at += 1;
            return (
              <span key={l} className="spin-letter" data-letter={letter}>
                <span className="spin-reel">
                  {[letter, ...passing(letters, at), letter].map((c, n) => (
                    <span key={n} data-letter={c} />
                  ))}
                </span>
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
};

export default SpinText;
