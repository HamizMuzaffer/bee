"use client";

import { useEffect, useState } from "react";
import { birthday } from "@/content/story";

type Parts = { d: number; h: number; m: number; s: number };

const split = (ms: number): Parts => {
  let s = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(s / 86400);
  s %= 86400;
  const h = Math.floor(s / 3600);
  s %= 3600;
  return { d, h, m: Math.floor(s / 60), s: s % 60 };
};

const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown() {
  // Time is read only in effects, so the server-rendered HTML stays stable.
  const [left, setLeft] = useState<Parts | null>(null);

  useEffect(() => {
    const target = new Date(birthday.year, birthday.month - 1, birthday.day);
    const tick = () => setLeft(split(target.getTime() - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const cells: [string, string][] = [
    [left ? String(left.d) : "–", "days"],
    [left ? pad(left.h) : "–", "hours"],
    [left ? pad(left.m) : "–", "minutes"],
    [left ? pad(left.s) : "–", "seconds"],
  ];

  return (
    <div className="clock" role="timer" aria-label="Countdown to her birthday">
      {cells.map(([v, l]) => (
        <div key={l}>
          <b>{v}</b>
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
}
