"use client";

import * as React from "react";

interface Props {
  words: readonly string[];
  typeMs?: number;
  deleteMs?: number;
  holdMs?: number;
}

/** Types each word, holds it, deletes it, then moves on to the next. */
export function Typewriter({
  words,
  typeMs = 70,
  deleteMs = 35,
  holdMs = 1800,
}: Props) {
  const [index, setIndex] = React.useState(0);
  const [text, setText] = React.useState(words[0] ?? "");
  const [deleting, setDeleting] = React.useState(false);
  const [animate, setAnimate] = React.useState(false);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAnimate(!reduce.matches && words.length > 1);
  }, [words.length]);

  React.useEffect(() => {
    if (!animate) return;
    const word = words[index];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () =>
          setText(
            deleting
              ? word.slice(0, text.length - 1)
              : word.slice(0, text.length + 1),
          ),
        deleting ? deleteMs : typeMs,
      );
    }
    return () => clearTimeout(timeout);
  }, [animate, text, deleting, index, words, typeMs, deleteMs, holdMs]);

  return (
    <span>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="print:hidden">
        {text}
        <span className="caret" />
      </span>
      <span aria-hidden="true" className="hidden print:inline">
        {words[0]}
      </span>
    </span>
  );
}
