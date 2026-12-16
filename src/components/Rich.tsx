import { Fragment } from "react";

/** Renders story text: [[blank]], **bold**, *italic*. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[\[.+?\]\]|\*\*.+?\*\*|\*.+?\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        if (p.startsWith("[[")) return <span key={i} className="blank">{p.slice(2, -2)}</span>;
        if (p.startsWith("**")) return <b key={i}>{p.slice(2, -2)}</b>;
        if (p.startsWith("*") && p.length > 2) return <i key={i}>{p.slice(1, -1)}</i>;
        return <Fragment key={i}>{p}</Fragment>;
      })}
    </>
  );
}
