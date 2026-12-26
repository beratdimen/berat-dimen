"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Icon from "@/components/icon";
import Port from "./port";

export default function PatchPanel({ ports, labels }) {
  const [selected, setSelected] = useState(0);
  const listRef = useRef(null);
  const current = ports[selected];

  // Kablonun başlangıcı seçili portun, bitişi ekranın ortasıdır
  const x = ((selected + 0.5) / ports.length) * 600;
  const cable = `M ${x} 0 C ${x} 85, 300 25, 300 100`;

  function onKeyDown(event) {
    const last = ports.length - 1;
    const target = {
      ArrowRight: selected === last ? 0 : selected + 1,
      ArrowLeft: selected === 0 ? last : selected - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    setSelected(target);
    listRef.current.children[target].focus();
  }

  return (
    <div className="mt-12 sm:mt-16">
      <p className="mb-3 text-muted">{labels.panelHint}</p>
      <div className="rounded-2xl bg-rack px-2 pt-5 pb-5 sm:px-8 sm:pt-6">
        <div ref={listRef} role="tablist" aria-label={labels.panelLabel} onKeyDown={onKeyDown} className="grid grid-cols-6">
          {ports.map((port, index) => (
            <Port key={port.slug} port={port} selected={index === selected} onSelect={() => setSelected(index)} />
          ))}
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none relative z-10 -mt-7 px-2 sm:px-8">
        <svg viewBox="0 0 600 100" preserveAspectRatio="none" className="h-24 w-full overflow-visible sm:h-28">
          <defs>
            <linearGradient id="cable-color" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
              <stop stopColor="#2bd4ff" />
              <stop offset="1" stopColor="#0a7be4" />
            </linearGradient>
          </defs>
          <path
            d={cable}
            style={{ d: `path("${cable}")` }}
            fill="none"
            stroke="url(#cable-color)"
            strokeWidth="9"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            className="transition-[d] duration-500 ease-[cubic-bezier(.3,1.4,.5,1)]"
          />
        </svg>
        <span className="absolute -bottom-1.5 left-1/2 h-5 w-9 -translate-x-1/2 rounded-t-md bg-blue" />
      </div>

      <div
        role="tabpanel"
        id="service-panel"
        aria-labelledby={`port-${current.slug}`}
        className="grid gap-6 rounded-2xl border-2 border-line bg-surface p-6 sm:p-10 md:min-h-72 md:grid-cols-[1.2fr_1fr] md:gap-12"
      >
        <div className="flex flex-col items-start">
          <h2 className="text-3xl sm:text-4xl">{current.title}</h2>
          <p className="mt-4 mb-6 max-w-lg text-lg text-muted">{current.summary}</p>
          <Link href={current.href} className="mt-auto font-semibold text-brand underline decoration-2 underline-offset-4 hover:text-ink">
            {labels.details}
          </Link>
        </div>
        <ul className="divide-y divide-line self-center">
          {current.items.map((item) => (
            <li key={item} className="flex items-center gap-3 py-3">
              <Icon name="right" className="size-4 text-brand" strokeWidth={2.6} />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
