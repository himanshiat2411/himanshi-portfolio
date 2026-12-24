let jumping = false;
export const isJumping = () => jumping;

// The page counts as jumping until it has stood still for a moment.
const markJump = () => {
  let timer;
  const wait = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      jumping = false;
      window.removeEventListener('scroll', wait);
    }, 160);
  };
  jumping = true;
  window.addEventListener('scroll', wait, { passive: true });
  wait();
};

// Scroll smoothly to a place on the page and move the keyboard focus there.
export const jumpTo = id => {
  const el = document.getElementById(id);
  if (!el) return;
  markJump();
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
};

export const JumpLink = ({ to, children, ...rest }) => (
  <a
    href={`#${to}`}
    onClick={e => {
      e.preventDefault();
      jumpTo(to);
    }}
    {...rest}
  >
    {children}
  </a>
);
