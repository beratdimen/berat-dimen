"use client";

import { useRef, useState } from "react";
import Icon from "@/components/icon";

// Kalan projeleri başka sayfaya gitmeden aynı yerde açıp kapatır
export default function ProjectReveal({ showLabel, hideLabel, children }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  function toggle() {
    setOpen(!open);
    // Liste kapanınca sayfa kısalır; buton ekranda kalsın
    if (open) requestAnimationFrame(() => buttonRef.current?.scrollIntoView({ block: "center", behavior: "instant" }));
  }

  return (
    <>
      <div id="more-projects" hidden={!open} className="mt-14">
        {children}
      </div>
      <div className="mt-12 flex justify-center">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="more-projects"
          onClick={toggle}
          className="inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 border-ink/20 px-6 py-2.5 font-semibold transition-colors hover:border-ink"
        >
          {open ? hideLabel : showLabel}
          <Icon name={open ? "up" : "down"} strokeWidth={2.4} />
        </button>
      </div>
    </>
  );
}
