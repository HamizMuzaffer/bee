import { io } from "next/cache";
import { locked, unlockAt } from "@/content/story";
import { Scene } from "@/components/Scene";

/** What everyone sees before the birthday. Also the Suspense fallback. */
export function Locked() {
  return (
    <section className="end night">
      <p className="hand">{locked.label}</p>
      <h2>{locked.title}</h2>
      <p className="small">{locked.note}</p>
    </section>
  );
}

/**
 * The finale and the film. The date is checked on the server on every request,
 * and the content is only imported once it has passed, so before the birthday
 * none of it reaches the browser (not in the HTML, not in the JS).
 *
 * Locally, `UNLOCK_PREVIEW=1 npm run dev` shows it early. Ignored in production,
 * so the live site on main cannot be opened early.
 */
export async function AfterBirthday({ index, from }: { index: number; from: string }) {
  await io(); // read the clock per request, never at build time
  const preview = process.env.NODE_ENV !== "production" && process.env.UNLOCK_PREVIEW === "1";
  // eslint-disable-next-line react-hooks/purity -- request-time clock, guarded by io() above
  if (!preview && Date.now() < unlockAt) return <Locked />;

  const { finale, ending } = await import("@/content/after");
  return (
    <>
      <Scene chapter={finale} index={index} from={from} />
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
    </>
  );
}
