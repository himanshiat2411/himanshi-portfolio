// The small signs the case studies share, 16 pixels wide.
const SIGNS = {
  up: 'M8 13V3M3.5 7.5L8 3l4.5 4.5',
  down: 'M8 3v10M3.5 8.5L8 13l4.5-4.5',
  right: 'M3 8h10M8.5 3.5L13 8l-4.5 4.5',
  same: 'M3 6h10M3 10h10',
  tick: 'M3.5 8.5l3 3 6-7',
  cross: 'M4 4l8 8M12 4l-8 8',
  plus: 'M8 3v10M3 8h10',
  minus: 'M3 8h10',
  again: 'M12.6 9.5A5 5 0 1 1 12 5M12.5 2v3.2h-3.2',
  ask: 'M5.6 6a2.4 2.4 0 1 1 3.5 2.1c-.7.4-1.1.9-1.1 1.6v.3M8 12.7v.01',
  open: 'M4 6.5l4 4 4-4'
};

const Sign = ({ name }) => (
  <svg className="cs-sign" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
    <path d={SIGNS[name]} />
  </svg>
);

export default Sign;
