import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useScramble } from '../hooks/useScramble';

const HERO_LINES = [
  [
    { text: 'Wait', accent: false },
    { text: 'anywhere.', accent: true },
  ],
  [
    { text: 'Be', accent: false },
    { text: 'seen', accent: false },
  ],
  [
    { text: 'on', accent: true },
    { text: 'time.', accent: true },
  ],
];

const FULL_TEXT = 'Wait anywhere. Be seen on time.';

export default function ScrambleHeading() {
  const { words, settled } = useScramble(FULL_TEXT, {
    duration: 900,
    stagger: 70,
  });

  const measureRefs = useRef([]);
  const [minWidths, setMinWidths] = useState([]);

  useLayoutEffect(() => {
    const measure = () => {
      const next = measureRefs.current.map((el) =>
        el ? Math.ceil(el.getBoundingClientRect().width) : 0
      );
      setMinWidths(next);
    };

    measure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
  }, []);

  useEffect(() => {
    const onResize = () => {
      const next = measureRefs.current.map((el) =>
        el ? Math.ceil(el.getBoundingClientRect().width) : 0
      );
      setMinWidths(next);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  let wordCursor = 0;

  return (
    <h1 className="type-display relative" aria-label={FULL_TEXT}>
      {/* Hidden reference copy used strictly to lock each word's exact min-width */}
      <span
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-0 top-0 select-none"
      >
        {HERO_LINES.map((line, lineIdx) => (
          <span key={lineIdx} className="block">
            {line.map((item, itemIdx) => {
              const idx = HERO_LINES.slice(0, lineIdx).reduce(
                (sum, l) => sum + l.length,
                0
              ) + itemIdx;
              return (
                <span
                  key={idx}
                  ref={(el) => {
                    measureRefs.current[idx] = el;
                  }}
                  className="inline-block mr-[0.26em] last:mr-0"
                >
                  {item.text}
                </span>
              );
            })}
          </span>
        ))}
      </span>

      {/* Visible scrambled-to-straight animated words */}
      <span aria-hidden="true">
        {HERO_LINES.map((line, lineIdx) => (
          <span key={lineIdx} className="block">
            {line.map((item) => {
              const currentIdx = wordCursor;
              wordCursor += 1;
              const animatedWord = words[currentIdx] ?? item.text;
              const widthPx = minWidths[currentIdx];

              const accentClass =
                item.accent && settled
                  ? 'accent'
                  : item.accent
                    ? 'text-brand'
                    : '';

              return (
                <span
                  key={currentIdx}
                  style={widthPx ? { minWidth: `${widthPx}px` } : undefined}
                  className={`inline-block whitespace-nowrap mr-[0.26em] last:mr-0 ${accentClass}`}
                >
                  {animatedWord}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </h1>
  );
}
