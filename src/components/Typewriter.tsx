import {useEffect, useState} from "react";
import {usePrefersReducedMotion} from "../hooks";

/** Types each word, holds, deletes, moves on. Shows the first word statically if reduced motion is on. */
export default function Typewriter({
  words,
  typeMs = 90,
  deleteMs = 45,
  holdMs = 1800,
}: {
  words: readonly string[];
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
}) {
  const reduce = usePrefersReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) {
      setText(words[0]);
      return;
    }
    const word = words[wordIndex];
    let t: number | undefined;

    if (!deleting && text === word) {
      t = window.setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    } else {
      t = window.setTimeout(
        () => setText(word.slice(0, deleting ? text.length - 1 : text.length + 1)),
        deleting ? deleteMs : typeMs,
      );
    }
    return () => window.clearTimeout(t);
  }, [text, deleting, wordIndex, words, reduce, typeMs, deleteMs, holdMs]);

  return (
    <span>
      {text}
      <span className="caret ml-0.5 inline-block h-[1em] w-[2px] translate-y-[3px] bg-flamingo" aria-hidden />
    </span>
  );
}
