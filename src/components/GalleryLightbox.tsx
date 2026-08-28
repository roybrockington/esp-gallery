"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export type GalleryItem = {
  src: string;
  alt: string;
  available: boolean;
};

/**
 * Calm image grid with an optional lightbox. Availability is resolved
 * server-side (see page.tsx) since this client component can't touch the
 * filesystem to check which assets have been uploaded yet.
 */
export default function GalleryLightbox({ items }: { items: GalleryItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = openIndex !== null ? items[openIndex] : null;

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <button
            key={item.src}
            type="button"
            onClick={() => item.available && setOpenIndex(i)}
            className={`group relative aspect-[4/5] overflow-hidden bg-white/[0.03] ${
              item.available ? "cursor-zoom-in" : "cursor-default"
            }`}
            aria-label={item.available ? `${item.alt} — open larger view` : undefined}
            disabled={!item.available}
          >
            {item.available ? (
              <Image
                src={`/${item.src}`}
                alt={item.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 border border-dashed border-white/15 p-4 text-center text-xs uppercase tracking-wide text-white/30">
                Image pending
                <br />
                {item.src}
              </div>
            )}
          </button>
        ))}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            className="absolute right-6 top-6 text-sm tracking-wide text-white/60 transition hover:text-white"
            onClick={() => setOpenIndex(null)}
          >
            Close
          </button>
          <div className="relative h-[80vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={`/${open.src}`} alt={open.alt} fill sizes="90vw" className="object-contain" />
          </div>
        </div>
      )}
    </>
  );
}
