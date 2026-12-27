import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

import { cropped } from './images';

// Pictures that open full size when clicked. ViewerProvider wraps the page and shows the open one.

const ViewerContext = createContext(() => {});

// Opens a picture full size: open({ src, width, height, alt }). For pictures that aren't a Shot.
export const useViewer = () => useContext(ViewerContext);

const Viewer = ({ shot, onClose }) => {
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const [actual, setActual] = useState(false);
  // Only offer the real size when it is clearly bigger than the window.
  const [canZoom] = useState(() => shot.width > window.innerWidth * 1.1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  // Zoom towards the point that was clicked, or the middle when the button was used.
  const toggle = event => {
    const stage = stageRef.current;
    const box = stage.firstElementChild.getBoundingClientRect();
    const onImage = event.currentTarget.tagName === 'IMG';
    const x = onImage ? (event.clientX - box.left) / box.width : 0.5;
    const y = onImage ? (event.clientY - box.top) / box.height : (stage.clientHeight / 2 - box.top) / box.height;
    flushSync(() => setActual(a => !a));
    const image = stage.firstElementChild;
    stage.scrollTo({
      left: x * image.offsetWidth - stage.clientWidth / 2,
      top: y * image.offsetHeight - stage.clientHeight / 2,
      behavior: 'instant'
    });
  };

  return (
    <dialog ref={dialogRef} className="cs-viewer" aria-label={shot.alt} onClose={onClose}>
      <div className="cs-viewer-bar">
        {canZoom && (
          <button type="button" onClick={toggle}>
            {actual ? 'Fit to screen' : 'Show actual size'}
          </button>
        )}
        <button type="button" onClick={() => dialogRef.current.close()}>
          Close
        </button>
      </div>
      {/* Clicking beside the picture closes it. */}
      <div
        ref={stageRef}
        className="cs-viewer-stage"
        data-actual={actual ? '' : undefined}
        onClick={e => e.target === e.currentTarget && dialogRef.current.close()}
      >
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          data-wide={shot.width >= shot.height * 0.9 ? '' : undefined}
          data-zoom={canZoom ? '' : undefined}
          onClick={canZoom ? toggle : undefined}
        />
      </div>
    </dialog>
  );
};

export const ViewerProvider = ({ children }) => {
  const [shot, setShot] = useState(null);
  return (
    <ViewerContext.Provider value={setShot}>
      {children}
      {shot && <Viewer shot={shot} onClose={() => setShot(null)} />}
    </ViewerContext.Provider>
  );
};

// ratio: crop a tall picture to its top part, e.g. '3 / 2'.
// wide: a flatter crop for wide windows, like ratio, so the picture doesn't push its part past one screen.
// box: show one part of the picture, [x, y, width, height] in its own pixels.
// opens: a different picture to open, e.g. the full page behind a cropped one.
// dense: a board or sheet meant to be read, so it always shows the enlarge mark.
export const Shot = ({ src, width, height, alt, ratio, wide, box, opens, dense }) => {
  const open = useViewer();
  const [, , w, h] = box || [0, 0, width, height];
  return (
    <button
      type="button"
      className="cs-shot"
      data-wide={wide ? '' : undefined}
      style={{ aspectRatio: ratio || `${w} / ${h}`, '--wide': wide }}
      aria-label={`Enlarge: ${alt}`}
      aria-haspopup="dialog"
      onClick={() => open({ alt, ...(opens || { src, width, height }) })}
    >
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        loading="lazy"
        data-part={box ? '' : undefined}
        style={box && cropped({ width, height }, box)}
      />
      {dense && (
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
        </svg>
      )}
    </button>
  );
};
