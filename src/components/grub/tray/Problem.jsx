import { useEffect, useRef, useState } from 'react';

import { PROBLEM } from '../../../content/grubngrab';
import { Dots, flag, Look, Part, Photo, still, Sub, Tag, useShow } from './base';

const { room, chat, costs } = PROBLEM;

/* ---------- The room ---------- */

const Room = () => (
  <Part data={room}>
    <ul className="grub-room">
      {room.photos.map(p => (
        <li key={p.id} data-photo={p.id}>
          <Look name={`room/${p.id}`} alt={p.alt} />
          {p.id === 'bag' && <Tag note={room.limit.note}>{room.limit.value}</Tag>}
        </li>
      ))}
    </ul>
    <p className="grub-trip">
      <b>{room.trip.from}</b>
      <i />
      <span>{room.trip.text}</span>
      <i />
      <b>{room.trip.to}</b>
    </p>
  </Part>
);

/* ---------- The chat ---------- */

const { turns, steps } = chat;

// The reader buys a table in a group chat, one question at a time. The seller answers all of them but one.
const Chat = () => {
  const box = useRef(null);
  const log = useRef(null);
  // How many turns are said, and how many of those have their answer by now.
  const [said, setSaid] = useState(() => (still() ? turns.length : 0));
  const [heard, setHeard] = useState(said);
  const stop = useShow(box, 1, 1200, () => setSaid(1));
  const next = turns[said];
  const step = said ? turns[said - 1].step : 0;

  useEffect(() => {
    if (heard >= said) return undefined;
    const id = setTimeout(() => setHeard(said), still() ? 0 : 900);
    return () => clearTimeout(id);
  }, [said, heard]);

  // The newest message is always in view.
  useEffect(() => {
    log.current.scrollTo({ top: log.current.scrollHeight, behavior: still() ? 'auto' : 'smooth' });
  }, [said, heard]);

  const press = () => {
    stop();
    if (next) setSaid(said + 1);
    else {
      setSaid(0);
      setHeard(0);
    }
  };

  return (
    <Part data={chat}>
      <div ref={box} className="grub-chat">
        <ol>
          {steps.map((s, i) => (
            <li key={s} data-on={flag(i <= step)} aria-current={i === step ? 'step' : undefined}>
              {s}
            </li>
          ))}
        </ol>
        <div className="grub-talk">
          <p>{chat.group}</p>
          <ul ref={log} aria-live="polite" tabIndex={0} aria-label={chat.group}>
            <li data-by="seller" data-post="">
              <Photo name={`items/${chat.post.thing}`} />
              {chat.post.text}
            </li>
            {turns.slice(0, said).flatMap((t, i) => [
              <li key={t.say} data-by="you">
                {t.say}
              </li>,
              <li key={`${t.say}-reply`} data-by="seller" data-open={flag(!t.reply)}>
                {t.reply && i < heard ? t.reply : <Dots label={chat.typing} />}
              </li>
            ])}
          </ul>
          <div>
            <span>{next ? chat.hint : chat.end.text}</span>
            <button type="button" onClick={press} disabled={heard < said}>
              {next ? next.say : chat.end.action}
            </button>
          </div>
        </div>
      </div>
      <Sub heading={costs.heading}>
        <dl className="grub-costs">
          {costs.items.map(c => (
            <div key={c.name}>
              <dt>{c.name}</dt>
              <dd>{c.text}</dd>
            </div>
          ))}
        </dl>
      </Sub>
    </Part>
  );
};

const Problem = () => (
  <>
    <Room />
    <Chat />
  </>
);

export default Problem;
