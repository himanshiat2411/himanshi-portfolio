import { useEffect, useRef, useState } from 'react';

import { jumpTo } from '../../case/jump';
import { flag, within } from './base';
import { Slide } from './slides';
import './Wheel.css';

// The slides of all chapters on a wheel, which comes out from behind the chapter list while someone points at
// it. The list itself stays as it is. The chapter pointed at lies flat in the middle, and the others fan out
// above and below. It turns with the list, the mouse wheel and the arrow keys. The list already names the
// chapters, so for screen readers there is nothing new here.
// menu: a ref to the chapter list.
const Wheel = ({ menu, chapters }) => {
  const disc = useRef(null);
  const timer = useRef(0);
  // After a press the wheel stays away until the pointer has left the list.
  const quiet = useRef(false);
  const [made, setMade] = useState(false);
  const [open, setOpen] = useState(false);
  const [turn, setTurn] = useState(0);
  const last = chapters.length - 1;
  const out = useRef(false);
  useEffect(() => {
    out.current = open;
  });

  const later = (ms, then) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(then, ms);
  };
  const close = () => {
    quiet.current = true;
    later(0, () => setOpen(false));
  };

  useEffect(() => {
    const list = menu.current;
    const rows = [...list.querySelectorAll('li')];
    const show = i => {
      if (quiet.current) return;
      setMade(true);
      setTurn(i);
      later(out.current ? 0 : 110, () => setOpen(true));
    };
    // Between two names, the nearer one counts.
    const near = y => {
      const far = rows.map(r => {
        const { top, height } = r.getBoundingClientRect();
        return Math.abs(top + height / 2 - y);
      });
      return far.indexOf(Math.min(...far));
    };
    const over = e => {
      if (e.pointerType === 'touch') return;
      const i = rows.indexOf(e.target.closest('li'));
      if (i >= 0) show(i);
      else if (!out.current) show(near(e.clientY));
      else clearTimeout(timer.current);
    };
    const leave = e => {
      if (disc.current?.contains(e.relatedTarget)) return;
      quiet.current = false;
      later(220, () => setOpen(false));
    };
    const focus = e => e.target.matches(':focus-visible') && show(rows.indexOf(e.target.closest('li')));
    const blur = e => !list.contains(e.relatedTarget) && leave(e);
    const press = e => e.target.closest('button') && close();
    list.addEventListener('pointerover', over);
    list.addEventListener('pointerleave', leave);
    list.addEventListener('focusin', focus);
    list.addEventListener('focusout', blur);
    list.addEventListener('click', press);
    return () => {
      list.removeEventListener('pointerover', over);
      list.removeEventListener('pointerleave', leave);
      list.removeEventListener('focusin', focus);
      list.removeEventListener('focusout', blur);
      list.removeEventListener('click', press);
      clearTimeout(timer.current);
    };
  }, [menu]);

  // While it is out, the mouse wheel turns it instead of the page, one slide at a time.
  useEffect(() => {
    if (!open) return undefined;
    let sum = 0;
    let rest;
    const roll = e => {
      e.preventDefault();
      clearTimeout(rest);
      rest = setTimeout(() => {
        sum = 0;
      }, 160);
      sum += e.deltaMode ? e.deltaY * 32 : e.deltaY;
      if (Math.abs(sum) < 56) return;
      const by = Math.sign(sum);
      sum = 0;
      setTurn(t => within(t + by, last));
    };
    const key = e => e.key === 'Escape' && close();
    const places = [menu.current, disc.current];
    places.forEach(p => p.addEventListener('wheel', roll, { passive: false }));
    document.addEventListener('keydown', key);
    return () => {
      clearTimeout(rest);
      places.forEach(p => p.removeEventListener('wheel', roll));
      document.removeEventListener('keydown', key);
    };
  }, [open, menu, last]);

  if (!made) return null;
  return (
    <div className="tak-wheel" data-open={flag(open)} style={{ '--turn': turn }} aria-hidden="true">
      <div
        ref={disc}
        className="tak-wheel-disc"
        onPointerEnter={() => clearTimeout(timer.current)}
        onPointerLeave={() => {
          quiet.current = false;
          later(220, () => setOpen(false));
        }}
      >
        {chapters.map((c, i) => (
          <div
            key={c.id}
            className="tak-wheel-slide"
            data-on={flag(i === turn)}
            style={{ '--i': i }}
            onClick={() => {
              if (i !== turn) {
                setTurn(i);
                return;
              }
              close();
              jumpTo(c.id);
            }}
          >
            <Slide chapter={c} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wheel;
