// A button gives a little under the finger. All of them sink by the same few pixels, so a large card
// scales much less than a small button.
const SINK = 8;
const LEAST = 0.96;
const PRESSED = 'button:not(.pt-spot), .tr-button, .cs-more li > a';

export const press = e => {
  const el = e.button === 0 && e.target.closest(PRESSED);
  if (!el || el.disabled || el.closest('.cs-bar, .cs-side')) return;
  const size = Math.max(el.offsetWidth, el.offsetHeight);
  if (!size) return;

  const sink = el.animate(
    { scale: String(Math.max(LEAST, 1 - SINK / size)) },
    { duration: 150, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
  );
  const until = new AbortController();
  const release = () => {
    until.abort();
    sink.onfinish = () => sink.cancel();
    sink.reverse();
  };
  ['pointerup', 'pointercancel', 'blur'].forEach(on => window.addEventListener(on, release, { signal: until.signal }));
};
