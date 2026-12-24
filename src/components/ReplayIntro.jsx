import { createPortal } from 'react-dom';

import useFooterInView from '../useFooterInView';
import './ReplayIntro.css';

// A small tab on the right edge of a case study that plays its intro film again. Shown once the
// intro has closed; the intro components render it in place of themselves.
const ReplayIntro = ({ onPlay }) => {
  const footerInView = useFooterInView();
  return createPortal(
    <button
      type="button"
      className="replay-intro"
      data-away={footerInView ? '' : undefined}
      onClick={onPlay}
      aria-label="Watch the intro video"
    >
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
        <path d="M4 2.5v11L13 8z" fill="currentColor" />
      </svg>
      Intro
    </button>,
    document.body
  );
};

export default ReplayIntro;
