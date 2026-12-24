import { useLayoutEffect } from 'react';

// Everything on a case study comes in once, as the reader gets to it, in the order it is read. Words fade in
// and rise a little, pictures are uncovered from the top, the numbers on them follow, and lines, bars and
// dots are drawn from the left. With reduced motion it is all simply there.
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const MOVES = {
  rise: { duration: 600, frames: { opacity: [0, 1], translate: ['0 16px', '0 0'] } },
  uncover: { duration: 900, frames: { clipPath: ['inset(0 0 100% 0)', 'inset(0)'] } },
  mark: { duration: 400, after: 400, frames: { opacity: [0, 1] } },
  // A little past its own edges, where arcs and dots reach.
  draw: { duration: 1200, frames: { clipPath: ['inset(-48px calc(100% + 48px) -48px -48px)', 'inset(-48px)'] } }
};
// What arrives together comes in one after the other, but nobody waits long for the last one.
const STEP = 50;
const LONGEST = 600;

const PICTURES = '.cs-shot, .cs-clip, .cs-film video, .cs-crop, .cs-scene, .cs-fit > img, li > img, li > span > img';
const MARKS = '.cs-pinned > span';
const DRAWN = '.cs-draw';
// These only hold other things, which come in one by one. So does anything with a picture in it.
const GROUPS =
  'ul, ol, dl, table, tbody, .cs-hero-words, .cs-opener, .cs-opener > div, .cs-words, .cs-decision > div, :is(.cs-chapter, .cs-beat, .cs-sub) > div:not(.pt, .cs-figure, .tl-rings)';

const partsOf = el => {
  if (el.matches(PICTURES)) return [[el, 'uncover']];
  if (el.matches(MARKS)) return [[el, 'mark']];
  if (el.matches(DRAWN)) return [[el, 'draw']];
  const inside = [...el.children].flatMap(partsOf);
  if (el.matches(GROUPS) || inside.some(([, move]) => move === 'uncover')) return inside;
  // The rest comes in whole, and then its bars, or the lines of the list that says what is in a chapter.
  return [[el, 'rise'], ...inside.filter(([part, move]) => move === 'draw' || part.matches('.cs-inside li'))];
};

export const useReveal = pageRef => {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const parts = [...pageRef.current.querySelectorAll('.cs-hero, .cs-chapter, .cs-beat, .cs-more')].flatMap(box => [
      // The line above a beat draws itself, see case.css.
      ...(box.matches('.cs-beat') ? [[box, 'line']] : []),
      ...[...box.children].filter(el => !el.matches('.cs-beat')).flatMap(partsOf)
    ]);
    const place = new Map(parts.map(([el], i) => [el, i]));

    const observer = new IntersectionObserver(
      entries => {
        let delay = 0;
        entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => place.get(a.target) - place.get(b.target))
          .forEach(({ target, boundingClientRect }) => {
            observer.unobserve(target);
            target.removeAttribute('data-wait');
            const move = MOVES[parts[place.get(target)][1]];
            if (!move || boundingClientRect.bottom < 0) return;
            const { duration, after = 0, frames } = move;
            target.animate(frames, { duration, delay: delay + after, easing: EASE, fill: 'backwards' });
            delay = Math.min(delay + STEP, LONGEST);
          });
      },
      // Everything above the window counts as reached, so nothing is missing there after a jump down the page.
      { rootMargin: '99999px 0px -8% 0px' }
    );
    parts.forEach(([el, move]) => {
      el.setAttribute('data-wait', move);
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      parts.forEach(([el]) => el.removeAttribute('data-wait'));
    };
  }, [pageRef]);
};
