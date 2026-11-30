import { useEffect, useState } from "react";

const prefersReducedMotion = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Types and deletes each word in turn.
const useTypewriter = (words) => {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const reduced = prefersReducedMotion();
  const word = words[index];

  useEffect(() => {
    if (reduced) return undefined;
    let delay = deleting ? 35 : 70;
    if (!deleting && length === word.length) delay = 1600;

    const timer = setTimeout(() => {
      if (!deleting && length === word.length) {
        setDeleting(true);
      } else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setLength((l) => l + (deleting ? -1 : 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [deleting, length, word, words.length, reduced]);

  return reduced ? words[0] : word.slice(0, length);
};

export default useTypewriter;
