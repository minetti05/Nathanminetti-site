import { CoverAndStatement, NextSeries, PreviewBar, getSeries, previewMeta } from "../shared";
import { ContactSheet } from "../ContactSheet";

export const metadata = previewMeta;

/** Option A: contact sheet grid of every photo, each opening a full-screen viewer. */
export default function OptionA() {
  const { p, next } = getSeries();
  return (
    <article>
      <PreviewBar current="a" />
      <CoverAndStatement p={p} />
      <ContactSheet
        images={p.images.map((im) => ({ src: im.src!, alt: im.alt, width: im.width!, height: im.height! }))}
      />
      <NextSeries next={next} />
    </article>
  );
}
