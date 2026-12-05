import type { Metadata } from "next";
import manifest from "@/data/image-manifest.json";
import type { ImageEntry } from "@/data/types";

export const metadata: Metadata = { title: "Photo credits" };

export default function CreditsPage() {
  const entries = Object.entries(manifest.images as Record<string, ImageEntry>);
  return (
    <main id="main" className="container-site section-y">
      <h1 className="display-l mb-6">Photo credits</h1>
      <p className="mb-12 max-w-[560px] text-body">Photography on this site is licensed for free use from Unsplash and Pexels. It stands in for the brand&apos;s own product photography.</p>
      <ul className="divide-y divide-line border-y border-line">
        {entries.map(([slot, e]) => (
          <li key={slot} className="flex flex-col gap-1 py-3 text-[15px] md:flex-row md:items-baseline md:justify-between">
            <span className="meta text-muted">{slot}</span>
            <span>
              {e.photoUrl ? <a href={e.photoUrl} target="_blank" rel="noopener noreferrer" className="link-draw">Photo by {e.photographer ?? "Unknown"}</a> : <>Photo by {e.photographer ?? "Unknown"}</>} on {e.source ?? "Unsplash"}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
