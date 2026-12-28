// The slides, headings and figures below the screen rise into place once, the first time the reader gets to
// them. Things that stand in a list come one after another. Nothing is hidden before this runs, for people who
// asked for less motion, or in print.
const BLOCKS = '.tr-slide, .tr-opener > p, .tr-part > header, .tr-figure > *';
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

// The things in a list, if they stand side by side or in a grid. Anything else rises as one.
const each = block => {
  const list = /^(UL|OL|DL)$/.test(block.tagName) && block.children.length > 1 && block.children.length < 9;
  return list && /grid|flex/.test(getComputedStyle(block).display) && block.scrollWidth <= block.clientWidth + 1 ? [...block.children] : [block];
};

export const reveal = page => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  const waiting = new Set();

  const show = (el, i = 0) => {
    if (!waiting.delete(el)) return;
    observer.unobserve(el);
    el.removeAttribute('data-wait');
    el.animate([{ opacity: 0, translate: '0 32px' }, {}], { duration: 700, delay: i * 80, easing: EASE, fill: 'backwards' });
  };

  const observer = new IntersectionObserver(
    entries => {
      // What the reader has jumped past is simply there when they scroll back up.
      const passed = entries.filter(e => !e.isIntersecting && e.boundingClientRect.bottom < 0);
      passed.forEach(e => {
        waiting.delete(e.target);
        observer.unobserve(e.target);
        e.target.removeAttribute('data-wait');
      });
      entries.filter(e => e.isIntersecting).forEach((e, i) => show(e.target, Math.min(i, 6)));
    },
    { rootMargin: '0px 0px -10% 0px' }
  );

  page.querySelectorAll(BLOCKS).forEach(block =>
    each(block).forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.setAttribute('data-wait', '');
      waiting.add(el);
      observer.observe(el);
    })
  );

  // Someone moving through the page with the keyboard never lands on something they can't see.
  const onFocus = e => waiting.forEach(el => el.contains(e.target) && show(el));
  page.addEventListener('focusin', onFocus);

  return () => {
    observer.disconnect();
    page.removeEventListener('focusin', onFocus);
    waiting.forEach(el => el.removeAttribute('data-wait'));
  };
};
