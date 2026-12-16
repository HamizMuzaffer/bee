"use client";

import { useRef, useState } from "react";
import { cover } from "@/content/story";

const SPRINKLES = ["#FFC4A3", "#F4C2C2", "#D4A24C", "#8FB088", "#6B3F2E"];

function sprinkle() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let i = 0; i < 50; i++) {
    const s = document.createElement("span");
    s.className = "spr";
    s.style.left = Math.random() * 100 + "vw";
    s.style.background = SPRINKLES[i % SPRINKLES.length];
    s.style.animationDelay = Math.random() * 0.7 + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 3400);
  }
}

export function ChocolateBox() {
  const { box } = cover;
  // TODO: unlock by real date (Feb 1–9) once the chapters are gated.
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState(box.idle);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const jokeIndex = useRef(0);

  const tap = (i: number) => {
    if (open) {
      setNote(box.unwrapped + box.unlocks[i]);
      if (i === box.unlocks.length - 1) sprinkle();
      return;
    }
    const b = refs.current[i];
    if (b) {
      b.classList.remove("wig");
      void b.offsetWidth;
      b.classList.add("wig");
    }
    // Walk through the jokes in order so the same one never shows twice in a row.
    setNote(box.jokes[jokeIndex.current++ % box.jokes.length]);
  };

  const togglePeek = () => {
    const next = !open;
    setOpen(next);
    setNote(next ? box.allOpen : box.idle);
    if (next) sprinkle();
  };

  return (
    <div className="box">
      <div className="lid" />
      <small>{box.intro}</small>
      <div className="choc">
        {box.unlocks.map((name, i) => {
          const last = i === box.unlocks.length - 1;
          return (
            <button
              key={name}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className={open ? "open" : last ? "gold" : undefined}
              aria-label={`Feb ${i + 1}: ${name}`}
              onClick={() => tap(i)}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
      <p className="note hand" aria-live="polite">
        {note}
      </p>
      <button className="peek" onClick={togglePeek}>
        {open ? box.back : box.peek}
      </button>
    </div>
  );
}
