import { useEffect, useRef, useState } from 'react';

// Clip: a silent recording that loops while it is on screen, with a button to pause it. People who
// prefer less motion see its first frame until they press play.
export const Clip = ({ src, width, height, label }) => {
  const ref = useRef(null);
  // What the reader last asked for. Leaving the screen pauses the clip without changing it.
  const wanted = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    wanted.current = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (wanted.current) video.play().catch(() => {});
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    wanted.current = !playing;
    if (playing) ref.current.pause();
    else ref.current.play().catch(() => {});
  };

  return (
    <div className="cs-clip" style={{ aspectRatio: `${width} / ${height}` }}>
      {/* The #t makes phones show a frame of the clip before it plays. */}
      <video
        ref={ref}
        src={`${src}#t=0.1`}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" onClick={toggle} aria-label={playing ? 'Pause the recording' : 'Play the recording'}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path d={playing ? 'M7 5h3v14H7zM14 5h3v14h-3z' : 'M8 5l11 7-11 7z'} />
        </svg>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  );
};

// Film: a longer video with sound, which only loads when someone plays it.
export const Film = ({ src, poster, width, height, label, caption }) => (
  <figure className="cs-film">
    <video src={src} poster={poster} width={width} height={height} controls playsInline preload="none" aria-label={label} />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);
