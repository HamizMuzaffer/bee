import type { Art } from "@/content/story";
import { Rich } from "@/components/Rich";
import { Polaroid, PhotoLine } from "./Polaroid";
import { PapaArt } from "./PapaArt";

function Donut() {
  return (
    <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true" className="bob donut">
      <circle cx="60" cy="60" r="46" fill="#E9B27A" />
      <circle cx="60" cy="60" r="38" fill="#F4B6B6" />
      <circle cx="60" cy="60" r="14" fill="#FFE3D3" />
      <g strokeWidth="5" strokeLinecap="round">
        <path d="M40 40l6 4" stroke="#FFF7F0" />
        <path d="M78 36l-3 6" stroke="#D4A24C" />
        <path d="M84 72l-6 2" stroke="#8FB088" />
        <path d="M38 76l6-2" stroke="#FFF7F0" />
      </g>
    </svg>
  );
}

function DinnerTable({ you, me, note }: { you: string; me: string; note: [string, string] }) {
  return (
    <svg viewBox="0 0 380 360" role="img" aria-label="The dinner table seen from above: both families seated, the two of you facing each other, and the biggest dessert sliding towards her" className="table">
      <circle cx="190" cy="180" r="118" fill="#FFF3EA" stroke="#D4A24C" strokeWidth="7" />
      <circle cx="190" cy="180" r="96" fill="none" stroke="#F4C2C2" strokeWidth="2" strokeDasharray="4 8" />
      <g fill="#C9A99A">
        <circle cx="62" cy="120" r="20" />
        <circle cx="62" cy="240" r="20" />
        <circle cx="318" cy="120" r="20" />
        <circle cx="318" cy="240" r="20" />
        <circle cx="120" cy="40" r="20" />
        <circle cx="260" cy="320" r="20" />
      </g>
      <circle cx="190" cy="36" r="25" fill="#F4B6B6" />
      <text x="190" y="42" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="20" fill="#4E3128">{you}</text>
      <circle cx="190" cy="326" r="25" fill="#FFB892" />
      <text x="190" y="332" textAnchor="middle" fontFamily="var(--font-hand)" fontSize="20" fill="#4E3128">{me}</text>
      <g fill="#FFFFFF" stroke="#EAD3C7">
        <circle cx="190" cy="92" r="20" />
        <circle cx="190" cy="268" r="20" />
        <circle cx="108" cy="140" r="17" />
        <circle cx="272" cy="220" r="17" />
      </g>
      <g className="bob">
        <path d="M190 200l-34-16a40 40 0 0 1 68 0z" fill="#8A5440" />
        <path d="M158 186a36 36 0 0 1 64 0" stroke="#FFC4A3" strokeWidth="4" fill="none" />
      </g>
      <path d="M228 170q30-40 -16-62" stroke="#9A4A3A" strokeWidth="2" fill="none" strokeDasharray="5 5" />
      <text x="248" y="160" fontFamily="var(--font-hand)" fontSize="19" fill="#4E3128">{note[0]}</text>
      <text x="248" y="180" fontFamily="var(--font-hand)" fontSize="19" fill="#4E3128">{note[1]}</text>
    </svg>
  );
}

function RingBox() {
  return (
    <svg viewBox="0 0 260 190" width="240" aria-hidden="true" className="ringBox">
      <g className="tw" fill="#FFE7B8">
        <circle cx="20" cy="30" r="3" />
        <circle cx="236" cy="18" r="2.5" />
        <circle cx="210" cy="90" r="2" />
        <circle cx="40" cy="120" r="2" />
      </g>
      <path d="M70 92L84 40h92l14 52z" fill="#F4B6B6" />
      <rect x="70" y="92" width="120" height="78" rx="12" fill="#E9A3A3" />
      <rect x="110" y="100" width="40" height="30" rx="8" fill="#5A3A40" />
      <g className="bob">
        <circle cx="130" cy="72" r="22" fill="none" stroke="#D4A24C" strokeWidth="7" />
        <path d="M121 50l9-13 9 13z" fill="#FFF7F0" stroke="#D4A24C" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** Picks the illustration for a chapter from its `art.kind`. */
export function ChapterArt({ art }: { art: Art }) {
  switch (art.kind) {
    case "photo":
      return <Polaroid photo={art.photo} tilt={art.tilt} aspect={art.aspect} style={{ maxWidth: 340, margin: "0 auto" }} />;
    case "papa":
      return <PapaArt {...art} />;
    case "line":
      return <PhotoLine photos={art.photos} />;
    case "bud":
      return (
        <>
          <Polaroid photo={art.photo} tilt={-3} aspect="4 / 3" style={{ maxWidth: 380, margin: "0 auto" }} />
          <Donut />
        </>
      );
    case "today":
      return (
        <>
          <Polaroid photo={art.photo} tilt={2} aspect="1" style={{ maxWidth: 340 }} />
          <div className="label" role="group" aria-label={art.label.title}>
            <b>{art.label.title}</b>
            <p>{art.label.serving}</p>
            {art.label.rows.map(([k, v], i) => (
              <div key={k} className={i === art.label.rows.length - 1 ? "last" : undefined}>
                <span>{k}</span>
                <strong>{v}</strong>
              </div>
            ))}
            <p>{art.label.footer}</p>
          </div>
        </>
      );
    case "dinner":
      return (
        <>
          <DinnerTable you={art.you} me={art.me} note={art.dessertNote} />
          <p className="hand center">{art.footer}</p>
        </>
      );
    case "finale":
      return (
        <>
          <RingBox />
          <div className="letter">
            <span className="tape" />
            <p className="hand">
              <Rich text={art.letter} />
            </p>
            <p className="hand sign">{art.signOff}</p>
          </div>
        </>
      );
  }
}
