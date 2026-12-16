import { chapters, cover, ending } from "@/content/story";
import { Cover } from "@/components/Cover";
import { Scene } from "@/components/Scene";
import { Vine } from "@/components/Vine";

export default function Home() {
  return (
    <>
      <Cover />
      <main className="story">
        <Vine />
        {chapters.map((c, i) => (
          <Scene key={c.id} chapter={c} index={i} from={i ? chapters[i - 1].sky : cover.sky} />
        ))}
        <section className="end night">
          <div className="film" role="img" aria-label={ending.film.title}>
            <svg width="72" height="72" viewBox="0 0 64 64" aria-hidden="true">
              <circle cx="32" cy="32" r="30" fill="#FFC4A3" />
              <path d="M26 20l20 12-20 12z" fill="#3A2630" />
            </svg>
            <span className="say">{ending.film.title}</span>
            <span className="small">{ending.film.note}</span>
          </div>
          <p className="hand last">{ending.last}</p>
        </section>
      </main>
    </>
  );
}
