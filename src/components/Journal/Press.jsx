import { useRef } from 'react';

// A button that answers when the finger lifts. Right after something has been dragged, a browser now and then
// leaves out the click, and the first tap would do nothing. The click still works for a keyboard or a screen reader.
const Press = ({ onPress, children, ...rest }) => {
  const from = useRef(null);
  const done = useRef(-Infinity);
  return (
    <button
      type="button"
      {...rest}
      onPointerDown={e => {
        e.stopPropagation();
        from.current = e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY } : null;
      }}
      onPointerCancel={() => {
        from.current = null;
      }}
      onPointerUp={e => {
        e.stopPropagation();
        const start = from.current;
        from.current = null;
        if (!start || Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12) return;
        done.current = performance.now();
        onPress();
      }}
      onClick={() => {
        if (performance.now() - done.current > 700) onPress();
      }}
    >
      {children}
    </button>
  );
};

export default Press;
