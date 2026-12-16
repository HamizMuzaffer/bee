import { Suspense } from "react";
import { chapters, cover } from "@/content/story";
import { AfterBirthday, Locked } from "@/components/AfterBirthday";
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
        {/* Everything after the last open chapter stays locked until Feb 9. */}
        <Suspense fallback={<Locked />}>
          <AfterBirthday index={chapters.length} from={chapters[chapters.length - 1].sky} />
        </Suspense>
      </main>
    </>
  );
}
