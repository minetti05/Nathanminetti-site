import { Photo } from "@/components/Photo";
import { CoverAndStatement, NextSeries, PreviewBar, getSeries, num, previewMeta } from "../shared";
import v from "../preview.module.css";

export const metadata = previewMeta;

/*
 * Option B: photobook spreads. The cover is photo 01, so the sequence continues from 02.
 * Proposed rhythm, in series order: singles and side-by-side pairs (photo numbers).
 */
const SPREADS: number[][] = [
  [2, 3], // snow: the buried bench, the snowman
  [4, 5], // aftermath: the empty field, the fallen tree
  [6], // the railing leading to the bridge
  [7, 8], // what rises over the neighborhood: the McDonald's sign, the church
  [9], // the crosswalk to the waterfront
  [10, 11], // the murals: "You are not alone", "Black Lives Matter"
  [12], // the pink mural, the balloon let go
  [13, 14], // breathing again: the crowded bridge path, the waterfront lawn
  [15], // the woman in red at Coney Island
  [16, 17], // Coney Island: the Nathan's sign, the roller coaster
  [18, 19], // looking up: the bridge tower, the Kinfolk rabbit
  [20], // the tilted river
  [21], // the question mark, to close
];

export default function OptionB() {
  const { p, next } = getSeries();
  const total = p.images.length;
  return (
    <article>
      <PreviewBar current="b" />
      <CoverAndStatement p={p} />
      <ol className={`wrap ${v.book}`}>
        {SPREADS.map((spread) => (
          <li key={spread.join("-")} className={spread.length === 2 ? v.pair : v.single}>
            {spread.map((n) => {
              const im = p.images[n - 1];
              const ratio = im.width! / im.height!;
              return (
                <figure
                  key={n}
                  className={v.page}
                  // Pairs share one height: each photo's width follows its own proportions
                  style={spread.length === 2 ? { flexGrow: ratio } : { width: `min(100%, 48rem, calc(80svh * ${ratio}))` }}
                >
                  <Photo
                    src={im.src!}
                    alt={im.alt}
                    width={im.width!}
                    height={im.height!}
                    sizes={spread.length === 2 ? "(min-width: 48rem) 45vw, 92vw" : "(min-width: 62rem) 50vw, 92vw"}
                    className={v.pageImg}
                  />
                  <figcaption className={v.pageNum}>{num(n, total)}</figcaption>
                </figure>
              );
            })}
          </li>
        ))}
      </ol>
      <NextSeries next={next} />
    </article>
  );
}
