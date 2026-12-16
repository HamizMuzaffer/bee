"use client";

import { useEffect, useRef } from "react";

/**
 * One vine for the whole story. It runs through every chapter's flower
 * (each `.node` inside the parent) and grows as she scrolls.
 */
export function Vine() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const story = svg?.parentElement;
    if (!svg || !story) return;

    let path: SVGPathElement | null = null;
    let len = 0;

    const grow = () => {
      if (!path) return;
      const r = story.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
      path.style.strokeDashoffset = String(len * (1 - p));
    };

    const draw = () => {
      const r = story.getBoundingClientRect();
      const nodes = [...story.querySelectorAll<SVGElement>(".node")].map((n) => {
        const b = n.getBoundingClientRect();
        return [b.left - r.left + b.width / 2, b.top - r.top + b.height * 0.55] as const;
      });
      if (!nodes.length) return;

      const w = r.width;
      const h = story.scrollHeight;
      const amp = w > 820 ? 70 : 16;
      const points = [...nodes, [nodes[0][0], h] as const];

      let prev: readonly [number, number] = [nodes[0][0], 0];
      let d = `M${prev[0]} 0`;
      let leaves = "";
      points.forEach((p, i) => {
        const my = (prev[1] + p[1]) / 2;
        const side = i % 2 ? amp : -amp;
        d += ` C${prev[0] + side} ${prev[1] + (my - prev[1]) * 0.6} ${p[0] + side} ${my + (p[1] - my) * 0.4} ${p[0]} ${p[1]}`;
        const lx = (prev[0] + p[0]) / 2 + side * 0.75;
        leaves += `<ellipse cx="${lx}" cy="${my}" rx="14" ry="6" fill="#A9C4A0" transform="rotate(${side > 0 ? 30 : -30} ${lx} ${my})"/>`;
        prev = p;
      });

      svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
      svg.innerHTML =
        `<path d="${d}" stroke="#D8E5D2" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        `<path class="grown" d="${d}" stroke="#8FB088" stroke-width="5" fill="none" stroke-linecap="round"/>` +
        leaves;
      path = svg.querySelector<SVGPathElement>(".grown");
      len = path?.getTotalLength() ?? 0;
      if (path) path.style.strokeDasharray = String(len);
      grow();
    };

    const ro = new ResizeObserver(draw);
    ro.observe(story);
    document.fonts?.ready.then(draw);
    addEventListener("scroll", grow, { passive: true });
    return () => {
      ro.disconnect();
      removeEventListener("scroll", grow);
    };
  }, []);

  return <svg ref={svgRef} id="vine" aria-hidden="true" />;
}
