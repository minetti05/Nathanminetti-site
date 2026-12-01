import { shareAlt, shareImage, shareSize } from "@/lib/shareImage";

// Default share image: see lib/shareImage.tsx.
export const alt = shareAlt;
export const size = shareSize;
export const contentType = "image/png";

export default function Image() {
  return shareImage();
}
