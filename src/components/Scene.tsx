import type { Chapter } from "@/content/story";
import { ChapterArt } from "@/components/art/ChapterArt";
import { StageFlower } from "@/components/Flowers";
import { InView } from "@/components/InView";
import { Rich } from "@/components/Rich";

function Arrow() {
  return (
    <svg viewBox="0 0 26 40" aria-hidden="true">
      <path d="M13 2v32M4 26l9 10 9-10" stroke="#9A4A3A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** One chapter: text on one side, art on the other, her flower on the vine between. */
export function Scene({ chapter, index, from }: { chapter: Chapter; index: number; from: string }) {
  const cls = ["scene", index % 2 ? "flip" : "", chapter.night ? "night" : ""].filter(Boolean).join(" ");
  // Each chapter's sky fades in from the one before, so the page reads as one day.
  const stop = chapter.night ? "28%" : "35%";

  return (
    <InView as="section" className={cls}>
      <div className="sky" style={{ background: `linear-gradient(${from}, ${chapter.sky} ${stop})` }} aria-hidden="true" />
      <StageFlower stage={chapter.stage} />
      <div className="txt">
        <p className="hand">{chapter.label}</p>
        <h2>{chapter.title}</h2>
        {chapter.body.map((t, i) => (
          <p key={i} className={t.startsWith("“") ? "say" : undefined}>
            <Rich text={t} />
          </p>
        ))}
        {chapter.aside && (
          <p className="hand aside">
            <Rich text={chapter.aside} />
          </p>
        )}
      </div>
      <div className="art">
        <ChapterArt art={chapter.art} />
      </div>
      {chapter.bridge && (
        <div className="bridge">
          <p className="hand">{chapter.bridge}</p>
          <Arrow />
        </div>
      )}
    </InView>
  );
}
