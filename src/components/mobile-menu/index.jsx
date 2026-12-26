"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Icon from "@/components/icon";
import NavLinks from "@/components/nav-links";

export default function MobileMenu({ items, labels }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  // Sayfa gizlendiğinde menü açık kalmasın
  useLayoutEffect(() => () => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen(!open)}
        className="grid size-11 place-items-center rounded-full hover:bg-line"
      >
        <Icon name={open ? "close" : "menu"} className="size-6" />
      </button>
      {open && (
        <nav
          id="mobile-menu"
          aria-label={labels.mainNav}
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-bg px-5 py-6"
        >
          <NavLinks items={items} linkClassName="py-3 font-display text-3xl font-extrabold" onNavigate={() => setOpen(false)} />
        </nav>
      )}
    </div>
  );
}
