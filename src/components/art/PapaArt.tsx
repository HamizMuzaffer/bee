"use client";

import { useState } from "react";
import type { Art } from "@/content/story";
import { InView } from "@/components/InView";

type Props = Extract<Art, { kind: "papa" }>;

function TreatBox({ note }: { note: string }) {
  return (
    <svg viewBox="0 0 340 210" aria-hidden="true">
      <path d="M30 80L64 26h212l34 54z" fill="#FBD5D5" />
      <rect x="30" y="80" width="280" height="118" rx="16" fill="#F4B6B6" />
      <rect x="30" y="80" width="280" height="14" fill="#E9A3A3" />
      <circle cx="86" cy="140" r="24" fill="#6B3F2E" />
      <circle cx="254" cy="140" r="24" fill="#6B3F2E" />
      <g className="bob">
        <circle cx="170" cy="134" r="42" fill="#8A5440" />
        <path d="M152 118q18-14 36 0" stroke="#FFC4A3" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="170" cy="134" r="50" fill="none" stroke="#D4A24C" strokeWidth="4" strokeDasharray="7 7" />
      </g>
      <text x="170" y="18" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="22" fill="#9A4A3A">
        {note}
      </text>
    </svg>
  );
}

export function PapaArt({ memories, boxNote, chores }: Props) {
  const [i, setI] = useState(0);

  return (
    <>
      <button className="treat" aria-label="Open Papa’s treat box for a memory" onClick={() => setI((n) => (n % (memories.length - 1)) + 1)}>
        <TreatBox note={boxNote} />
      </button>
      <p className="hand memory" aria-live="polite">
        {memories[i]}
      </p>
      <InView className="chores">
        <span className="pin" />
        <h3>{chores.title}</h3>
        <p className="sub">{chores.subtitle}</p>
        <ul>
          {chores.items.map((c) => (
            <li key={c}>
              <s>{c}</s>
              <span className="stamp">{chores.stamp}</span>
            </li>
          ))}
        </ul>
        <p className="hand foot">{chores.footer}</p>
      </InView>
    </>
  );
}
