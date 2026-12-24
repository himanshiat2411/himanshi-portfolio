import { useEffect, useState } from 'react';

// True while the footer is on screen, so buttons that float over the page can keep off its links.
const useFooterInView = () => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '0px 0px -80px' });
    observer.observe(document.getElementById('contact'));
    return () => observer.disconnect();
  }, []);

  return inView;
};

export default useFooterInView;
