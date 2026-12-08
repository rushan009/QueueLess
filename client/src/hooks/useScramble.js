import { useEffect, useState } from 'react';

const SCRAMBLE_ALPHABET =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function scrambleWord(word, progress) {
  let out = '';
  for (let charIndex = 0; charIndex < word.length; charIndex += 1) {
    const ch = word[charIndex];
    // Preserve spaces and punctuation
    if (!/[A-Za-z0-9]/.test(ch)) {
      out += ch;
      continue;
    }
    if (progress > charIndex / word.length) {
      out += ch;
    } else {
      const randIdx = Math.floor(Math.random() * SCRAMBLE_ALPHABET.length);
      out += SCRAMBLE_ALPHABET[randIdx];
    }
  }
  return out;
}

/**
 * Splits text into words and runs a staggered requestAnimationFrame scramble-to-straight
 * animation on mount, respecting prefers-reduced-motion.
 */
export function useScramble(text, { duration = 900, stagger = 70 } = {}) {
  const targetWords = text.split(' ');
  const reduced = prefersReducedMotion();

  const [words, setWords] = useState(() =>
    reduced
      ? targetWords
      : targetWords.map((w) => scrambleWord(w, 0))
  );
  const [settled, setSettled] = useState(reduced);

  useEffect(() => {
    const cleanWords = text.split(' ');
    if (prefersReducedMotion()) {
      setWords(cleanWords);
      setSettled(true);
      return undefined;
    }

    setSettled(false);
    setWords(cleanWords.map((w) => scrambleWord(w, 0)));

    const startTime = performance.now();
    const totalTime = (cleanWords.length - 1) * stagger + duration;
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const nextWords = cleanWords.map((word, index) => {
        const wordElapsed = elapsed - index * stagger;
        if (wordElapsed <= 0) {
          return scrambleWord(word, 0);
        }
        const progress = Math.min(1, wordElapsed / duration);
        if (progress >= 1) return word;
        return scrambleWord(word, progress);
      });

      setWords(nextWords);

      if (elapsed < totalTime) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setWords(cleanWords);
        setSettled(true);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [text, duration, stagger]);

  return {
    targetWords,
    words,
    settled,
  };
}
