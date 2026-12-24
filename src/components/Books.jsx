import { useRef, useState } from 'react';

import './Books.css';

// Drop a cover into src/assets/books/<slug>.webp (or .jpg/.png) and it shows when the book opens.
const covers = import.meta.glob('../assets/books/*.{webp,jpg,jpeg,png}', { eager: true, import: 'default' });
const bookCover = slug => Object.entries(covers).find(([path]) => path.includes(`/${slug}.`))?.[1];

// `h` is the spine's height in percent, `ink` the text on covers too dark for black.
const BOOKS = [
  { title: 'The Psychology of Money', slug: 'psychology-of-money', bg: '#f4f1ea', fg: '#1a1a1a', author: 'Morgan Housel', h: 92, note: 'People rarely decide by the numbers. I design for how they actually decide.' },
  { title: 'The Monk Who Sold His Ferrari', slug: 'monk-who-sold-his-ferrari', bg: '#f08224', fg: '#141414', author: 'Robin Sharma', h: 84, note: 'Taking things away makes a life clearer. It does the same for a screen.' },
  { title: 'Don’t Believe Everything You Think', slug: 'dont-believe-everything-you-think', bg: '#ffffff', fg: '#c2451f', author: 'Joseph Nguyen', h: 76, note: 'My first idea is only a guess, so I check it with research.' },
  { title: 'The Power of Your Subconscious Mind', slug: 'power-of-your-subconscious-mind', bg: '#ffffff', fg: '#111111', author: 'Joseph Murphy', h: 88, note: 'Most choices happen before we notice. Good defaults matter.' },
  { title: 'Think and Grow Rich', slug: 'think-and-grow-rich', bg: '#151515', fg: '#f2b134', ink: '#ffffff', author: 'Napoleon Hill', h: 80, note: 'A clear goal turns effort into progress. Every project starts with one.' },
  { title: 'The Courage to Be Disliked', slug: 'courage-to-be-disliked', bg: '#ffffff', fg: '#d42a20', author: 'Kishimi & Koga', h: 94, note: 'I can defend a design decision without needing everyone to love it.' },
  { title: 'Atomic Habits', slug: 'atomic-habits', bg: '#fbf7ee', fg: '#1a1a1a', author: 'James Clear', h: 82, note: 'Small, repeated improvements win. I design and iterate the same way.' },
  { title: 'The Art of Laziness', slug: 'art-of-laziness', bg: '#f7f7f5', fg: '#1d1b3a', author: 'Library Mindset', h: 72, note: 'The easiest path is the one people take. Make the right path the easy one.' },
  { title: 'Deep Work', slug: 'deep-work', bg: '#f6eed2', fg: '#3a3d45', author: 'Cal Newport', h: 86, note: 'My best work comes from long, quiet focus, so I protect it.' },
  { title: 'Thinking, Fast and Slow', slug: 'thinking-fast-and-slow', bg: '#f1ede6', fg: '#1a1a1a', author: 'Daniel Kahneman', h: 96, note: 'People mostly act on instinct. A screen should not make them think twice.' },
  { title: 'Who Will Cry When You Die?', slug: 'who-will-cry-when-you-die', bg: '#2fb4ea', fg: '#101820', author: 'Robin Sharma', h: 78, note: 'Work that helps people outlasts work that just looks good.' },
  { title: 'The Alchemist', slug: 'the-alchemist', bg: '#f08a24', fg: '#701310', author: 'Paulo Coelho', h: 74, note: 'You learn on the way there. Every project teaches me something new.' },
  { title: 'The Kite Runner', slug: 'the-kite-runner', bg: '#a9cdea', fg: '#8f2118', author: 'Khaled Hosseini', h: 90, note: 'Empathy starts with understanding someone else’s story. That is research.' },
  { title: 'Rich Dad Poor Dad', slug: 'rich-dad-poor-dad', bg: '#4b2a7a', fg: '#f5c518', ink: '#ffffff', author: 'Robert Kiyosaki', h: 84, note: 'Build things that keep paying you back. I try to design systems that do.' },
  { title: 'Show Your Work!', slug: 'show-your-work', bg: '#f7d117', fg: '#111111', author: 'Austin Kleon', h: 70, note: 'Share how you got there. That is why my case studies show the messy middle.' },
  { title: 'Keep Going', slug: 'keep-going', bg: '#1f5fb8', fg: '#ffffff', ink: '#ffffff', author: 'Austin Kleon', h: 66, note: 'Creativity is a daily practice. I don’t wait for a good idea to arrive.' },
  { title: 'Steal Like an Artist', slug: 'steal-like-an-artist', bg: '#111111', fg: '#ffffff', ink: '#ffffff', author: 'Austin Kleon', h: 74, note: 'Nothing is original. I study great work and remix it into something new.' },
  { title: 'Everything Is F*cked', slug: 'everything-is-fcked', bg: '#13b5c0', fg: '#0b0b0b', author: 'Mark Manson', h: 88, note: 'Hope is fragile, honesty is not. I would rather show a real problem than a pretty one.' }
];

// "You are 90% of the books you read": a shelf of spines with one book open at a time. Pointing at a
// spine, tapping it or reaching it with the keyboard opens that book and closes the other.
const Books = () => {
  const shelf = useRef(null);
  // The shelf scrolls sideways on phones, so there the book that starts open is one of the first.
  const [open, setOpen] = useState(() => (window.matchMedia('(max-width: 900px)').matches ? 2 : 9));

  // On a shelf that scrolls, the opened book moves to the middle.
  const pick = i => {
    setOpen(i);
    const row = shelf.current.firstElementChild;
    const wide = row.firstElementChild.offsetWidth;
    const step = (row.offsetWidth - wide) / (BOOKS.length - 1);
    shelf.current.scrollTo({ left: i * step - (shelf.current.clientWidth - wide) / 2 });
  };

  return (
    <section className="books" id="books">
      <div className="container">
        <h2 className="section-heading">You are 90% of the books you read</h2>
        <p className="books-lede">
          Here’s my version. <span data-for="mouse">Hover a spine to see what it taught me.</span>
          <span data-for="touch">Tap a spine to see what it taught me.</span>
        </p>
        <div className="books-frame">
          <div ref={shelf} className="books-shelf">
            <ul>
              {BOOKS.map((book, i) => (
                <li
                  key={book.slug}
                  className="book"
                  data-open={i === open ? '' : undefined}
                  data-pushed={i > open ? '' : undefined}
                  style={{ '--i': i, '--h': `${book.h}%`, '--cover': book.bg, '--title': book.fg, '--ink': book.ink }}
                >
                  <button
                    type="button"
                    aria-expanded={i === open}
                    aria-controls={`book-${book.slug}`}
                    onPointerEnter={e => e.pointerType === 'mouse' && setOpen(i)}
                    onFocus={() => pick(i)}
                    onClick={() => pick(i)}
                  >
                    {book.title}
                  </button>
                  <div className="book-open" id={`book-${book.slug}`}>
                    <img src={bookCover(book.slug)} alt="" loading="lazy" />
                    <p className="book-title" aria-hidden="true">
                      {book.title}
                    </p>
                    <p>{book.author}</p>
                    <p>{book.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Books;
