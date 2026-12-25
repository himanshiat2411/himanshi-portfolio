import { useEffect, useRef } from 'react';
import './PhoneBook.css';

// The journal on a phone: one page at a time, in its own place on the page. The book stays still while the page
// scrolls, and the scroll turns it. A page folds flat towards the left edge and shows its blank back as it goes
// over. A tap or a sideways swipe scrolls on by one page. Photos and stickers can only be moved while the
// stickers are out, so they never get in the way of scrolling.
const clamp = v => Math.min(1, Math.max(0, v));
const smooth = v => v * v * (3 - 2 * v);

// Of the scroll that belongs to a page, it lies still for the first part and turns in the rest.
const REST = 0.35;
const SWIPE = 30;
const TAP = 8;

// leaves: what is on each page, the cover first. at: the page on top. onPage: the page on top changed.
// render: draws a page.
const PhoneBook = ({ leaves, at, onPage, editing, onEditing, onDeselect, onReset, render, picked, tray, ghost }) => {
  const track = useRef(null);
  const sheets = useRef([]);
  const start = useRef(null);
  const shown = useRef(at);
  const report = useRef(onPage);
  report.current = onPage;
  const last = leaves.length - 1;

  // How much scroll one page takes.
  const step = () => (track.current.offsetHeight - track.current.firstElementChild.offsetHeight) / (last + REST);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const along = Math.min(last, Math.max(0, -track.current.getBoundingClientRect().top / step()));
      let top = 0;
      sheets.current.forEach((sheet, i) => {
        if (!sheet) return;
        let turn = i === last ? 0 : smooth(clamp((along - i - REST) / (1 - REST)));
        if (still) turn = Math.round(turn);
        if (turn > 0.5) top = i + 1;
        sheet.style.transform = `scaleX(${Math.cos(turn * Math.PI)})`;
        sheet.style.zIndex = turn > 0.5 ? leaves.length + i : leaves.length - i;
        sheet.style.setProperty('--shade', Math.sin(turn * Math.PI));
        sheet.toggleAttribute('data-back', turn > 0.5);
      });
      // Only the pages that can be seen are drawn.
      sheets.current.forEach((sheet, i) => {
        if (sheet) sheet.style.visibility = i < top - 2 || i > top + 1 ? 'hidden' : '';
      });
      // The heart button would sit on top of Reset, so it steps aside while the book fills the screen.
      const { top: from, bottom } = track.current.getBoundingClientRect();
      document.documentElement.toggleAttribute('data-journal', from < 1 && bottom > window.innerHeight - 1);
      if (top !== shown.current) {
        shown.current = top;
        report.current(top);
      }
    };
    const ask = () => {
      frame ||= requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
      document.documentElement.removeAttribute('data-journal');
    };
  }, [last, leaves.length]);

  // One flick, one page: the scroll stops where each page lies flat. The stops are only on while a finger is
  // scrolling. Left on during a tap, Safari pulls the page back to the stop it came from.
  const move = useRef({ frame: 0, to: null });
  const halt = () => {
    cancelAnimationFrame(move.current.frame);
    move.current = { frame: 0, to: null };
  };
  useEffect(() => {
    const { style } = document.documentElement;
    const finger = () => {
      halt();
      style.scrollSnapType = 'y proximity';
    };
    window.addEventListener('touchmove', finger, { passive: true });
    window.addEventListener('wheel', halt, { passive: true });
    return () => {
      halt();
      window.removeEventListener('touchmove', finger);
      window.removeEventListener('wheel', halt);
      style.scrollSnapType = '';
    };
  }, []);

  // Taps move the page themselves, a small step on every frame. Tapping again on the way goes one page further.
  const goTo = page => {
    const to = Math.min(last, Math.max(0, page));
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    halt();
    document.documentElement.style.scrollSnapType = 'none';
    const from = window.scrollY;
    const end = Math.round(track.current.querySelectorAll('.jrp-stop')[to].getBoundingClientRect().top + from);
    const time = still ? 0 : Math.min(1200, 500 + 100 * Math.abs(end - from) / step());
    const began = performance.now();
    const go = now => {
      const k = time ? clamp((now - began) / time) : 1;
      window.scrollTo({ top: from + (end - from) * smooth(k), behavior: 'instant' });
      move.current = k < 1 ? { frame: requestAnimationFrame(go), to } : { frame: 0, to: null };
    };
    move.current = { frame: requestAnimationFrame(go), to };
  };
  const turn = by => goTo((move.current.to ?? at) + by);

  const down = e => {
    if (editing || picked) onDeselect();
    else if (e.isPrimary) start.current = { x: e.clientX, y: e.clientY };
  };
  const up = e => {
    const from = start.current;
    start.current = null;
    if (!from) return;
    const dx = e.clientX - from.x;
    const dy = e.clientY - from.y;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1);
    else if (Math.hypot(dx, dy) < TAP) {
      const { left, width } = e.currentTarget.getBoundingClientRect();
      turn(e.clientX < left + width * 0.25 ? -1 : 1);
    }
  };

  return (
    <div className="jr jr--phone">
      <div ref={track} className="jrp-track" style={{ '--turns': last }}>
        <div className="jrp-frame">
          <div
            className={`jrp-book${editing ? ' is-editing' : ''}`}
            role="group"
            aria-label="Photo journal"
            onPointerDown={down}
            onPointerUp={up}
            onPointerCancel={() => {
              start.current = null;
            }}
          >
            {leaves.map((leaf, i) => (
              <div
                key={leaf}
                ref={el => {
                  sheets.current[i] = el;
                }}
                className="jrp-leaf"
                data-leaf={leaf}
                inert={i !== at}
              >
                {render(leaf)}
              </div>
            ))}
            {editing && <div className="jrp-tray" onPointerDown={e => e.stopPropagation()}>{tray}</div>}
          </div>

          <div className="jrp-bar">
            {at > 0 && (
              <>
                <button type="button" aria-pressed={editing} onClick={() => onEditing(!editing)}>
                  {editing ? 'Done' : 'Stickers'}
                </button>
                <span aria-label={`Page ${at} of ${last}`}>{`${at}/${last}`}</span>
                <button
                  type="button"
                  onClick={() => {
                    onReset();
                    goTo(0);
                  }}
                >
                  Reset
                </button>
              </>
            )}
          </div>
        </div>
        {leaves.map((leaf, i) => (
          <i key={leaf} className="jrp-stop" style={{ '--i': i }} aria-hidden="true" />
        ))}
      </div>
      {ghost}
    </div>
  );
};

export default PhoneBook;
