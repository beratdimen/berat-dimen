"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavLinks({ items, className = "", linkClassName = "px-3 py-2", onNavigate }) {
  const pathname = usePathname();

  return (
    <ul className={className}>
      {items.map(({ href, label, exact }) => {
        const active = pathname === href || (!exact && pathname.startsWith(`${href}/`));
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`block font-medium whitespace-nowrap transition-colors hover:text-brand ${active ? "text-brand" : "text-ink"} ${linkClassName}`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
