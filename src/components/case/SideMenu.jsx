import { useEffect, useRef } from 'react';

import LineSidebar from '../LineSidebar/LineSidebar';
import { jumpTo } from './jump';
import './SideMenu.css';

// The chapters down the left edge, in place of the chapter bar on windows with room for both the menu and
// the page. active: the id of the chapter being read. wheel: what a project shows beside the list while someone
// points at it, given the list and the chapters.
const SideMenu = ({ chapters, active, wheel: Wheel }) => {
  const ref = useRef(null);
  const at = chapters.findIndex(c => c.id === active);

  useEffect(() => {
    const menu = ref.current;
    const footer = document.querySelector('footer');
    const bands = [...document.querySelectorAll('.cs-beat[data-band], .cs-opener[data-dark]')];
    let frame = 0;
    const place = () => {
      frame = 0;
      // It stops above the footer: once the footer would reach it, it moves up with the page.
      const bottom = (window.innerHeight + menu.offsetHeight) / 2;
      const room = footer ? footer.getBoundingClientRect().top - 32 - bottom : 0;
      menu.style.setProperty('--lift', `${Math.min(0, room)}px`);
      // A line turns light while a dark band is behind it.
      const dark = bands.map(b => b.getBoundingClientRect());
      menu.querySelectorAll('li').forEach(li => {
        const { top, height } = li.getBoundingClientRect();
        const y = top + height / 2;
        li.toggleAttribute('data-light', dark.some(d => d.top <= y && y < d.bottom));
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(place);
    };
    place();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div ref={ref} className="cs-side">
        <LineSidebar
          label="Chapters"
          items={chapters.map(c => c.label)}
          active={at}
          onItemClick={i => jumpTo(chapters[i].id)}
          accentColor="var(--cs-accent)"
          textColor="var(--cs-soft)"
          markerColor="var(--cs-mid)"
          showIndex
          markerLength={36}
          itemGap={14}
          fontSize={0.875}
        />
      </div>
      {Wheel && <Wheel menu={ref} chapters={chapters} />}
    </>
  );
};

export default SideMenu;
