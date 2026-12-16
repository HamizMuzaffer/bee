import Image from "next/image";
import type { CSSProperties } from "react";
import type { Photo } from "@/content/story";

function Envelope() {
  return (
    <svg width="26" height="20" viewBox="0 0 26 20" aria-hidden="true">
      <rect x="1" y="1" width="24" height="18" rx="3" fill="#FFF7F0" stroke="#9A4A3A" strokeWidth="2" />
      <path d="M2 3l11 8 11-8" stroke="#9A4A3A" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function Polaroid({
  photo,
  tilt = 0,
  aspect = "4 / 5",
  tape = true,
  style,
}: {
  photo: Photo;
  tilt?: number;
  aspect?: string;
  tape?: boolean;
  style?: CSSProperties;
}) {
  return (
    <figure className="photo" style={{ transform: `rotate(${tilt}deg)`, ...style }}>
      {tape && <span className="tape" />}
      <div className="ph" style={{ aspectRatio: aspect }}>
        {photo.src ? (
          <Image src={photo.src} alt={photo.label} fill sizes="(max-width: 820px) 90vw, 400px" style={{ objectFit: "cover" }} />
        ) : (
          photo.label
        )}
      </div>
      {photo.caption && <figcaption className="cap">{photo.caption}</figcaption>}
      {photo.voiceNote && (
        <button className="env" aria-label={`Play ${photo.label}’s voice note`}>
          <Envelope />
          {photo.voiceNote}
        </button>
      )}
    </figure>
  );
}

/** Polaroids pegged along a string. */
export function PhotoLine({ photos }: { photos: Photo[] }) {
  return (
    <div className="line">
      {photos.map((p) => (
        <Polaroid key={p.label} photo={p} aspect="1" tape={false} />
      ))}
    </div>
  );
}
