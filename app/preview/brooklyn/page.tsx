import { redirect } from "next/navigation";

// /preview/brooklyn opens Option A; the bar at the top switches between options.
export default function PreviewIndex() {
  redirect("/preview/brooklyn/a");
}
