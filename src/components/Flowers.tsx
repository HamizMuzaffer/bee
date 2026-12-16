import type { ReactNode } from "react";
import type { Stage } from "@/content/story";

const C = {
  leaf: "#A9C4A0",
  stem: "#8FB088",
  peach: "#FFB892",
  pink: "#F4B6B6",
  gold: "#D4A24C",
  goldStem: "#B08A3E",
  soil: "#C99A80",
  his: "#E58F6B",
};

/** Papa's flower. It appears beside hers in every chapter. */
function Gold({ x, y, r = 7, tilt = 0 }: { x: number; y: number; r?: number; tilt?: number }) {
  return (
    <g transform={`rotate(${tilt} ${x} 170)`}>
      <path d={`M${x} 170V${y + r * 1.4}`} stroke={C.goldStem} strokeWidth="2.5" />
      <g fill={C.gold}>
        <circle cx={x} cy={y - r * 0.4} r={r} />
        <circle cx={x + r * 1.4} cy={y + r * 0.6} r={r} />
        <circle cx={x - r * 1.4} cy={y + r * 0.6} r={r} />
        <circle cx={x} cy={y + r * 1.4} r={r} />
      </g>
      <circle cx={x} cy={y + r * 0.6} r={r * 0.6} fill="#FFE7B8" />
    </g>
  );
}

/** Five alternating petals with a gold ring at the centre. */
function Bloom({ x, y, size, ring = true }: { x: number; y: number; size: number; ring?: boolean }) {
  const rx = size * 0.6;
  const ry = size;
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a, i) => (
        <ellipse key={a} cy={-size * 1.05} rx={rx} ry={ry} fill={i % 2 ? C.pink : C.peach} transform={`rotate(${a})`} />
      ))}
      {ring ? <circle r={size * 0.45} fill="none" stroke={C.gold} strokeWidth="5" /> : <circle r={size * 0.4} fill={C.gold} />}
    </g>
  );
}

/** His flower: four petals, a deeper peach. */
function His({ x, y, size }: { x: number; y: number; size: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 90, 180, 270].map((a) => (
        <ellipse key={a} cy={-size} rx={size * 0.65} ry={size * 0.95} fill={C.his} transform={`rotate(${a})`} />
      ))}
      <circle r={size * 0.5} fill="#FFE3D3" />
    </g>
  );
}

const Leaf = ({ x, y, a }: { x: number; y: number; a: number }) => (
  <ellipse cx={x} cy={y} rx="16" ry="7" fill={C.leaf} transform={`rotate(${a} ${x} ${y})`} />
);

function Shades({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 16} y={y - 8} width="14" height="9" rx="3" fill="#3A2A26" />
      <rect x={x + 2} y={y - 8} width="14" height="9" rx="3" fill="#3A2A26" />
      <path d={`M${x - 2} ${y - 4}h4`} stroke="#3A2A26" strokeWidth="2" />
    </g>
  );
}

const STAGES: Record<Stage, ReactNode> = {
  seed: (
    <>
      <ellipse cx="85" cy="128" rx="58" ry="18" fill={C.soil} />
      <ellipse cx="85" cy="118" rx="12" ry="9" fill="#8A5440" />
      <path d="M85 112c0-10 4-16 10-20" stroke={C.stem} strokeWidth="3" fill="none" />
      <Gold x={128} y={84} r={6} />
    </>
  ),
  sprout: (
    <>
      <ellipse cx="85" cy="150" rx="50" ry="14" fill={C.soil} />
      <path d="M85 148V86" stroke={C.stem} strokeWidth="4" />
      <Leaf x={70} y={110} a={-30} />
      <Leaf x={100} y={100} a={30} />
      <circle cx="85" cy="80" r="8" fill={C.pink} />
      <Gold x={130} y={96} />
    </>
  ),
  people: (
    <>
      <path d="M85 132c-10 14-26 22-40 26M85 132c10 14 26 22 40 26M85 132v26" stroke="#B98A73" strokeWidth="3" fill="none" />
      <circle cx="40" cy="104" r="26" fill={C.stem} />
      <circle cx="130" cy="104" r="26" fill={C.stem} />
      <Shades x={40} y={104} />
      <Shades x={130} y={104} />
      <path d="M85 132V70" stroke={C.stem} strokeWidth="4" />
      <Leaf x={72} y={92} a={-30} />
      <ellipse cx="85" cy="62" rx="9" ry="12" fill={C.pink} />
      <Gold x={152} y={122} r={6} />
    </>
  ),
  stem: (
    <>
      <path d="M85 170V52" stroke={C.stem} strokeWidth="4" />
      <Leaf x={70} y={120} a={-30} />
      <Leaf x={100} y={94} a={30} />
      <ellipse cx="85" cy="44" rx="12" ry="17" fill={C.pink} />
      <Gold x={128} y={110} />
    </>
  ),
  bud: (
    <>
      <path d="M85 170V60" stroke={C.stem} strokeWidth="4" />
      <Leaf x={68} y={122} a={-30} />
      <Leaf x={102} y={100} a={30} />
      <path d="M85 30c18 6 20 30 0 34c-20-4-18-28 0-34z" fill={C.peach} />
      <path d="M85 30c8 8 8 26 0 34" stroke={C.pink} strokeWidth="5" fill="none" />
      <Gold x={126} y={104} tilt={-12} />
    </>
  ),
  bloom: (
    <>
      <path d="M85 170V90" stroke={C.stem} strokeWidth="4" />
      <Leaf x={68} y={140} a={-30} />
      <Bloom x={85} y={64} size={22} />
      <Gold x={134} y={118} />
    </>
  ),
  pair: (
    <>
      <path d="M70 170V96" stroke={C.stem} strokeWidth="4" />
      <Bloom x={70} y={72} size={18} ring={false} />
      <path d="M124 170V112" stroke={C.stem} strokeWidth="4" transform="rotate(-12 124 170)" />
      <His x={112} y={102} size={14} />
      <Gold x={30} y={128} />
    </>
  ),
  garden: (
    <>
      <g className="tw" fill="#FFE7B8">
        <circle cx="20" cy="20" r="2.5" />
        <circle cx="150" cy="30" r="2" />
        <circle cx="160" cy="80" r="2.5" />
      </g>
      <path d="M85 170V80" stroke={C.stem} strokeWidth="4" />
      <Bloom x={85} y={56} size={21} />
      <Gold x={34} y={110} r={8} />
      <path d="M136 170V118" stroke={C.stem} strokeWidth="4" />
      <His x={136} y={108} size={13} />
    </>
  ),
};

/** Her flower at a given stage of life, with Papa's gold flower beside it. */
export function StageFlower({ stage }: { stage: Stage }) {
  return (
    <svg className="node pop" viewBox="0 0 170 170" aria-hidden="true">
      {STAGES[stage]}
    </svg>
  );
}

/** The flower that blooms petal by petal on the cover. */
export function CoverFlower() {
  return (
    <svg viewBox="0 0 200 200" width="150" height="150" aria-hidden="true" className="coverFlower">
      <path d="M100 200C94 170 110 150 100 122" stroke={C.stem} strokeWidth="5" fill="none" />
      <ellipse cx="80" cy="162" rx="18" ry="8" fill={C.leaf} transform="rotate(-30 80 162)" />
      {[0, 72, 144, 216, 288].map((a, i) => (
        <g key={a} className="petal" style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
          <ellipse cx="100" cy="64" rx="22" ry="33" fill={i % 2 ? C.pink : C.peach} transform={`rotate(${a} 100 100)`} />
        </g>
      ))}
      <circle className="petal" style={{ animationDelay: "0.75s" }} cx="100" cy="100" r="15" fill="none" stroke={C.gold} strokeWidth="6" />
    </svg>
  );
}
