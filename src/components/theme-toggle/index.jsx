"use client";

import Icon from "@/components/icon";

export default function ThemeToggle({ label }) {
  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Depolama kapalıysa tercih yalnızca bu sayfada geçerli olur
    }
  }

  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="grid size-11 place-items-center rounded-full hover:bg-line">
      <Icon name="moon" className="size-5 dark:hidden" />
      <Icon name="sun" className="hidden size-5 dark:block" />
    </button>
  );
}
