"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProjectGallery({ images, title, color, labels }) {
  const [active, setActive] = useState(0);

  return (
    <section aria-label={labels.gallery}>
      <div style={{ backgroundColor: color }} className="grid place-items-center rounded-2xl px-4 py-10 sm:px-16 sm:py-16">
        <Image
          src={images[active]}
          alt={`${title} ${labels.imageAlt}, ${active + 1}/${images.length}`}
          width={930}
          height={532}
          sizes="(min-width: 1024px) 860px, 90vw"
          loading="eager"
          className="h-auto w-full max-w-[860px]"
        />
      </div>
      <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-4">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            aria-label={`${labels.show} ${index + 1}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            style={{ backgroundColor: color }}
            className={`rounded-lg p-1.5 ring-brand ring-offset-2 ring-offset-bg transition-opacity sm:p-3 ${index === active ? "ring-2" : "opacity-60 hover:opacity-100"}`}
          >
            <Image src={image} alt="" width={930} height={532} sizes="200px" className="h-auto w-full" />
          </button>
        ))}
      </div>
    </section>
  );
}
