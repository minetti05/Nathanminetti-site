import { Photo } from "./Photo";
import type { GalleryImage } from "@/lib/content";
import g from "./CaseGallery.module.css";

/**
 * Campaign images in a case study. The first is shown wide; the rest sit two to a row
 * in matching frames, each shown whole (never cropped). An optional credit sits below.
 */
export function CaseGallery({ images, credit }: { images: GalleryImage[]; credit?: string }) {
  if (images.length === 0) return null;
  return (
    <figure className={g.gallery} aria-label="Campaign images">
      <ul className={g.grid}>
        {images.map((im, i) => (
          <li key={im.src} className={i === 0 ? `${g.item} ${g.lead}` : g.item}>
            <Photo
              src={im.src}
              alt={im.alt}
              width={im.width}
              height={im.height}
              sizes={i === 0 ? "(max-width: 48rem) 100vw, 75vw" : "(max-width: 48rem) 100vw, 38vw"}
              className={g.img}
            />
          </li>
        ))}
      </ul>
      {credit && <figcaption className={g.credit}>{credit}</figcaption>}
    </figure>
  );
}
