import { useCallback, useEffect, useRef, useState } from 'react';

import './Journal.css';
import { STICKERS, STICKER_KEYS } from './stickers';
import PhoneBook from './PhoneBook';

// A scrapbook journal for the About page photos. It starts as a closed black notebook; click or
// drag to open, then click or drag a page to turn it. Visitors can drop stickers from the tray
// onto any page and move them around. Nothing is saved: a reload brings back the default book.
// Phones get the same book one page at a time, see PhoneBook. A phone set to show desktop sites says it is wide,
// so a finger on an upright screen counts as well.
const PHONE = '(max-width: 760px), (pointer: coarse) and (orientation: portrait)';
const usePhone = () => {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const change = () => setPhone(query.matches);
    query.addEventListener('change', change);
    return () => query.removeEventListener('change', change);
  }, []);
  return phone;
};

const tilt = i => [-3, 2.5, -1.5, 3, -2, 1.5][i % 6];
const PAPER = ['lined', 'grid', 'kraft', 'dots'];

// Default stickers per page side, in the corners the prints leave free: [type, x%, y%, rotation].
const DEFAULTS = {
  0: [['story', 76, 13, -6], ['bouquet', 14, 82, -8]],
  1: [['pin', 82, 14, 0], ['eye', 16, 87, 10]],
  2: [['stamp', 84, 16, 8], ['note', 16, 84, -8]],
  3: [['cat', 80, 15, -4], ['vinyl', 17, 87, 6]],
  4: [['star', 84, 16, 10], ['hearts', 17, 85, -6]],
  5: [['youcan', 84, 18, 8], ['pin', 18, 88, -20]],
  6: [['star', 86, 16, 12], ['note', 16, 86, -6]],
  7: [['camera', 80, 15, 8], ['stamp', 16, 87, -6]],
  8: [['vinyl', 84, 15, -10], ['eye', 17, 88, 12]],
  9: [['bouquet', 86, 22, 10], ['youcan', 18, 88, -6]],
  end: [['story', 50, 16, -5], ['hearts', 16, 90, -8], ['stamp', 84, 90, 8]],
  blank: [['pin', 18, 12, -10], ['star', 82, 88, 14]]
};

// Default spots for the two prints on a page.
const PRINT_SPOTS = [
  [37, 33],
  [63, 72]
];

let uid = 0;
const makeDefaults = sides => {
  const out = {};
  sides.forEach((items, i) => {
    out[i] = items.map((p, j) => ({ id: `p${p.id}`, kind: 'photo', photo: p.id, tall: !!p.tall, x: PRINT_SPOTS[j][0], y: PRINT_SPOTS[j][1] - (p.tall && j === 1 ? 4 : 0), rot: tilt(Number(p.id) + j), size: 1 }));
  });
  Object.entries(DEFAULTS).forEach(([page, list]) => {
    out[page] = [...(out[page] || []), ...list.map(([type, x, y, rot]) => ({ id: `s${uid++}`, kind: 'sticker', type, x, y, rot, size: 1 }))];
  });
  return out;
};

// Anything on a page you can pick up: a print or a sticker. Drag to move it on the page,
// or drop it on the facing page to stick it there instead.
const Item = ({ item, page, lifted, onSelect, onMove, onDrop, children }) => {
  const drag = useRef(null);
  const onPointerDown = e => {
    e.stopPropagation();
    onSelect(page, item.id);
    const host = e.currentTarget.closest('[data-page]').getBoundingClientRect();
    drag.current = { host, dx: e.clientX - (host.left + (item.x / 100) * host.width), dy: e.clientY - (host.top + (item.y / 100) * host.height) };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = e => {
    const d = drag.current;
    if (!d) return;
    onMove(page, item.id, ((e.clientX - d.dx - d.host.left) / d.host.width) * 100, ((e.clientY - d.dy - d.host.top) / d.host.height) * 100);
  };
  const end = e => {
    e.stopPropagation();
    if (drag.current) onDrop(page, item.id, e.clientX, e.clientY);
    drag.current = null;
    onSelect(page, item.id, false);
  };
  const st = item.kind === 'sticker' ? STICKERS[item.type] : null;
  return (
    <div
      className={`jr-item jr-item--${item.kind}${item.tall ? ' is-tall' : ''}${item.added ? ' is-added' : ''}${lifted ? ' is-lifted' : ''}`}
      style={{
        left: `${item.x}%`,
        top: `${item.y}%`,
        '--rot': `${item.rot}deg`,
        '--size': item.size,
        ...(st ? { '--w': st.w, aspectRatio: st.ar } : null)
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
      role="button"
      tabIndex={0}
      aria-label={`${st ? st.label : 'Photo'}, drag to move`}
    >
      {children}
    </div>
  );
};

const EMAIL = 'himanshiat2411@gmail.com';

const Journal = ({ photos, pages }) => {
  const [copied, setCopied] = useState(false);
  const copyEmail = () => {
    navigator.clipboard?.writeText(EMAIL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };
  const byId = Object.fromEntries(photos.map(p => [p.id, p]));
  const sides = pages.map(pg => pg.ids.map(id => byId[id]).filter(Boolean));
  // Leaf 0 is the cover (inside note on its back); the last leaf ends the book.
  // The cover's inside holds the first page; the last page backs onto the back cover,
  // so turning past the final spread closes the book.
  const leaves = [{ front: 'cover', back: 0 }];
  for (let i = 1; i < sides.length; i += 2) leaves.push({ front: i, back: i + 1 < sides.length ? i + 1 : 'end' });
  // A last open spread: "more stories soon" on the left, a blank page on the right for visitors' stickers.
  if (leaves[leaves.length - 1].back === 'end') leaves.push({ front: 'blank', back: 'backcover' });
  else leaves.push({ front: 'end', back: 'blank' }, { front: null, back: 'backcover' });

  const max = leaves.length;
  const [turned, setTurned] = useState(0);
  const [items, setItems] = useState(() => makeDefaults(sides));
  const [selected, setSelected] = useState(null); // { page, id }
  const [lifted, setLifted] = useState(null); // id being dragged
  const [ghost, setGhost] = useState(null); // tray sticker being dragged
  const [page, setPage] = useState(0); // on a phone: the page on top, 0 is the cover
  const phone = usePhone();
  const [editing, setEditing] = useState(false);
  const single = ['cover', ...sides.map((_, i) => i), 'end', 'blank'];

  const open = turned > 0 && turned < max;
  const next = () => setTurned(t => Math.min(max, t + 1));
  const prev = () => setTurned(t => Math.max(0, t - 1));

  // Page turning: a sideways drag turns, a tap turns by which half was hit.
  const start = useRef(null);
  const onPointerDown = e => {
    start.current = { x: e.clientX, y: e.clientY };
    setSelected(null);
  };
  const onPointerUp = e => {
    if (!start.current) return;
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next();
      else prev();
    } else if (Math.abs(dx) < 6 && Math.abs(dy) < 6) {
      const r = e.currentTarget.getBoundingClientRect();
      if (turned === 0 || e.clientX >= r.left + r.width / 2) next();
      else prev();
    }
  };

  // ---------- Editing page items ----------
  const clamp = v => Math.max(2, Math.min(98, v));
  const select = useCallback((page, id, lift = true) => {
    setSelected({ page: String(page), id });
    setLifted(lift ? id : null);
  }, []);
  const move = useCallback((page, id, x, y) => {
    setItems(all => ({ ...all, [page]: all[page].map(s => (s.id === id ? { ...s, x: clamp(x), y: clamp(y) } : s)) }));
  }, []);
  // Dropped over the facing page: move the item across to it.
  const drop = useCallback((page, id, cx, cy) => {
    const host = document.elementsFromPoint(cx, cy).find(el => el.dataset && el.dataset.page !== undefined);
    if (!host || host.dataset.page === String(page)) return;
    const to = host.dataset.page;
    const r = host.getBoundingClientRect();
    setItems(all => {
      const it = all[page].find(s => s.id === id);
      if (!it) return all;
      const moved = { ...it, x: clamp(((cx - r.left) / r.width) * 100), y: clamp(((cy - r.top) / r.height) * 100) };
      return { ...all, [page]: all[page].filter(s => s.id !== id), [to]: [...(all[to] || []), moved] };
    });
    setSelected({ page: to, id });
  }, []);
  const edit = fn => {
    if (!selected) return;
    const { page, id } = selected;
    setItems(all => ({ ...all, [page]: all[page].map(s => (s.id === id ? fn(s) : s)) }));
  };
  const removeSelected = () => {
    if (!selected) return;
    const { page, id } = selected;
    setItems(all => ({ ...all, [page]: all[page].filter(s => s.id !== id) }));
    setSelected(null);
  };
  const add = (page, type, x, y) => {
    const id = `s${uid++}`;
    setItems(all => ({ ...all, [page]: [...(all[page] || []), { id, kind: 'sticker', type, x: clamp(x), y: clamp(y), rot: Math.round(Math.random() * 24 - 12), size: 1, added: true }] }));
    setSelected({ page: String(page), id });
  };
  const reset = () => {
    setItems(makeDefaults(sides));
    setSelected(null);
    setTurned(0);
  };

  // The page a tapped tray sticker lands on: the right-hand page, or the left one at the end.
  const currentPage = () => {
    if (phone) return String(single[page]);
    if (turned === 0) {
      setTurned(1);
      return '0';
    }
    if (turned >= max) return String(sides.length - 1);
    const content = leaves[turned].front;
    return String(content);
  };

  // Dragging from the tray: a ghost follows the pointer and drops onto whichever page is under it.
  const trayDown = (e, type) => {
    e.preventDefault();
    setGhost({ type, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY });
  };
  useEffect(() => {
    if (!ghost) return undefined;
    const onMove = e => setGhost(g => g && { ...g, x: e.clientX, y: e.clientY });
    const onUp = e => {
      const g = ghost;
      setGhost(null);
      if (Math.hypot(e.clientX - g.sx, e.clientY - g.sy) <= 8) {
        add(currentPage(), g.type, 50, 50);
        return;
      }
      const under = document.elementsFromPoint(e.clientX, e.clientY);
      const host = under.find(el => el.dataset && el.dataset.page !== undefined);
      if (!host || under[0].closest('.jrp-tray')) return;
      const r = host.getBoundingClientRect();
      add(host.dataset.page, g.type, ((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp, { once: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ghost?.type, ghost?.sx]);

  // On a phone, a sticker that is tapped gets a small remove button.
  const picked = selected && (items[selected.page] || []).find(s => s.id === selected.id && s.kind === 'sticker');

  const itemLayer = page => (
    <div className="jr-items">
      {(items[page] || []).map(it => {
        const p = it.kind === 'photo' ? byId[it.photo] : null;
        return (
          <Item key={it.id} item={it} page={page} lifted={lifted === it.id} onSelect={select} onMove={move} onDrop={drop}>
            {p ? (
              <figure className="jr-print">
                <span className={`jr-tape jr-tape--${Number(p.id) % 3}`} aria-hidden="true" />
                <img src={p.img} alt={p.alt} draggable="false" loading="lazy" />
                <figcaption>
                  <span className="jr-place">{p.place}</span>
                  {p.caption}
                </figcaption>
              </figure>
            ) : (
              STICKERS[it.type].svg
            )}
          </Item>
        );
      })}
      {phone && picked && selected.page === String(page) && !lifted && (
        <div className="jrp-pick" style={{ left: `${picked.x}%`, top: `${picked.y}%`, '--w': STICKERS[picked.type].w, aspectRatio: STICKERS[picked.type].ar }}>
          <button
            type="button"
            className={`${picked.x > 74 ? 'is-left' : ''}${picked.y < 14 ? ' is-low' : ''}`}
            aria-label={`Remove ${STICKERS[picked.type].label}`}
            onPointerDown={e => e.stopPropagation()}
            onPointerUp={e => e.stopPropagation()}
            onClick={removeSelected}
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );

  const renderSide = (content, side) => {
    if (content === 'cover')
      return (
        <div className="jr-cover">
          <span>{phone ? 'Click to open' : 'Drag or tap to open'}</span>
        </div>
      );
    if (content === 'backcover') return <div className="jr-cover jr-cover--back" />;
    if (content === null) return <div className={`jr-page jr-page--${side} jr-paper--lined`} />;
    const key = String(content);
    const note =
      content === 'inside' ? (
        <div className="jr-note">
          <p>
            Beside design,
            <br />
            you will find me <em>here</em>
          </p>
          <span className="jr-note-sub">Forts, cafés, art fests and the odd camel. Move anything around, it won’t be kept</span>
        </div>
      ) : content === 'end' ? (
        <div className="jr-note">
          <p>
            More stories
            <br />
            <em>soon</em>
          </p>
          <span className="jr-note-sub">Until then, this page is yours. Stick something on it</span>
          <div className="jr-contact" onPointerDown={e => e.stopPropagation()} onPointerUp={e => e.stopPropagation()}>
            <span>To know more about me</span>
            <span className="jr-contact-row">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <button type="button" onClick={copyEmail} aria-label={copied ? 'Email copied' : 'Copy email'} title={copied ? 'Copied' : 'Copy email'}>
                {copied ? (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="9" y="9" width="12" height="12" rx="2" />
                    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
                  </svg>
                )}
              </button>
            </span>
          </div>
        </div>
      ) : content === 'blank' ? (
        <div className="jr-note jr-note--blank">
          <span className="jr-note-sub">your stickers go here{phone ? '' : ' →'}</span>
        </div>
      ) : null;
    const paper = typeof content === 'number' ? PAPER[content % PAPER.length] : 'lined';
    return (
      <div className={`jr-page jr-page--${side} jr-paper--${paper}`} data-page={key}>
        {note}
        {typeof content === 'number' && <h4 className="jr-title">{pages[content].title}</h4>}
        {typeof content === 'number' && (
          <span className="jr-folio" aria-hidden="true">
            {`p. ${content + 1}`}
          </span>
        )}
        {itemLayer(key)}
      </div>
    );
  };

  const sel = selected && (items[selected.page] || []).find(s => s.id === selected.id);
  const selLabel = sel ? (sel.kind === 'photo' ? 'Photo' : STICKERS[sel.type].label) : null;

  // On a phone: the sticker tray and the book itself.
  const trayGrid = (
    <div className="jr-tray-grid">
      {STICKER_KEYS.map(k => (
        <button key={k} type="button" className="jr-tray-item" onPointerDown={e => trayDown(e, k)} onClick={e => e.detail === 0 && add(currentPage(), k, 50, 50)} aria-label={`Add ${STICKERS[k].label}`}>
          <span style={{ aspectRatio: STICKERS[k].ar }}>{STICKERS[k].svg}</span>
        </button>
      ))}
    </div>
  );
  const ghostSticker = ghost && (
    <span className="jr-ghost" style={{ left: ghost.x, top: ghost.y, aspectRatio: STICKERS[ghost.type].ar }} aria-hidden="true">
      {STICKERS[ghost.type].svg}
    </span>
  );

  if (phone)
    return (
      <PhoneBook
        leaves={single}
        at={page}
        onPage={n => {
          setSelected(null);
          setPage(n);
          if (n === 0) setEditing(false);
        }}
        editing={editing}
        onEditing={on => {
          setEditing(on);
          setSelected(null);
        }}
        onDeselect={() => setSelected(null)}
        onReset={() => {
          setEditing(false);
          reset();
        }}
        render={content => renderSide(content, 'right')}
        picked={!!picked}
        tray={trayGrid}
        ghost={ghostSticker}
      />
    );

  return (
    <div className="jr">
      <div className="jr-stage">
        <div
          className={`jr-book${open ? ' is-open' : ''}${turned === max ? ' is-end' : ''}${turned === 0 ? ' is-closed' : ''}`}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          role="group"
          aria-roledescription="journal"
          aria-label={`Photo journal, ${turned === 0 ? 'closed' : `spread ${turned} of ${max - 1}`}`}
        >
          {/* The edge of the pages, and the ribbon that marks one */}
          <div className="jr-peeks" aria-hidden="true">
            <span className="jr-edges" />
            <span className="jr-ribbon" />
          </div>
          {leaves.map((leaf, i) => {
            const isTurned = i < turned;
            return (
              <div key={i} className={`jr-leaf${isTurned ? ' is-turned' : ''}`} style={{ zIndex: isTurned ? i + 1 : max - i + 1 }}>
                <div className="jr-face jr-face--front">{renderSide(leaf.front, 'right')}</div>
                <div className="jr-face jr-face--back">{renderSide(leaf.back, 'left')}</div>
              </div>
            );
          })}
        </div>

        <div className="jr-controls">
          <button type="button" onClick={prev} disabled={turned === 0} aria-label="Previous page">
            ←
          </button>
          <span>{turned === 0 ? 'Closed' : turned === max ? 'The end' : `${turned} / ${max - 1}`}</span>
          <button type="button" onClick={next} disabled={turned === max} aria-label="Next page">
            →
          </button>
        </div>
      </div>

      <aside className="jr-tray" aria-label="Stickers">
        <div className="jr-tray-head">
          <h3>Stickers</h3>
          <p>Drag one onto a page, or tap to add it. Photos and stickers both move, even across to the other page</p>
        </div>
        <div className="jr-tray-grid">
          {STICKER_KEYS.map(k => (
            <button key={k} type="button" className="jr-tray-item" onPointerDown={e => trayDown(e, k)} aria-label={`Add ${STICKERS[k].label}`}>
              <span style={{ aspectRatio: STICKERS[k].ar }}>{STICKERS[k].svg}</span>
            </button>
          ))}
        </div>
        <div className={`jr-tools${sel ? '' : ' is-idle'}`}>
          <span className="jr-tools-label">{selLabel || 'Tap something on the page to edit it'}</span>
          <div className="jr-tools-row">
            <button type="button" disabled={!sel} onClick={() => edit(s => ({ ...s, rot: s.rot - 15 }))}>
              ↺ Rotate
            </button>
            <button type="button" disabled={!sel} onClick={() => edit(s => ({ ...s, rot: s.rot + 15 }))}>
              Rotate ↻
            </button>
            <button type="button" disabled={!sel} onClick={() => edit(s => ({ ...s, size: Math.min(2, s.size + 0.15) }))}>
              Bigger
            </button>
            <button type="button" disabled={!sel} onClick={() => edit(s => ({ ...s, size: Math.max(0.5, s.size - 0.15) }))}>
              Smaller
            </button>
            <button type="button" disabled={!sel || sel.kind === 'photo'} onClick={removeSelected}>
              Remove
            </button>
          </div>
        </div>
        <div className="jr-tray-foot">
          <span>Nothing here is saved. Leave and it goes back to how I made it</span>
          <button type="button" onClick={reset}>
            Reset
          </button>
        </div>
      </aside>

      {ghost && (
        <span className="jr-ghost" style={{ left: ghost.x, top: ghost.y, aspectRatio: STICKERS[ghost.type].ar }} aria-hidden="true">
          {STICKERS[ghost.type].svg}
        </span>
      )}
    </div>
  );
};

export default Journal;
