import { cover } from "@/content/story";
import { ChocolateBox } from "@/components/ChocolateBox";
import { Countdown } from "@/components/Countdown";
import { CoverFlower } from "@/components/Flowers";

export function Cover() {
  return (
    <header className="cover" style={{ background: cover.sky }}>
      <div className="coverInner">
        <div>
          <p className="hand">{cover.greeting}</p>
          <h1>{cover.title}</h1>
          <p className="say">{cover.lede}</p>
          <Countdown />
          <p className="hand small">{cover.afterClock}</p>
        </div>
        <div>
          <CoverFlower />
          <ChocolateBox />
        </div>
      </div>
    </header>
  );
}
