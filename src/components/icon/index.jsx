const paths = {
  laptop: "M5 5h14v10H5zM2 19h20M9 19v-1h6v1",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16",
  network: "M9 3h6v5H9zM2 16h6v5H2zM16 16h6v5h-6zM12 8v4M5 16v-4h14v4",
  nas: "M4 3h16v18H4zM4 9h16M4 15h16M7.5 6h.01M7.5 12h.01M7.5 18h.01M12 6h5M12 12h5M12 18h5",
  printer: "M7 8V3h10v5M7 17H3V8h18v9h-4M7 14h10v7H7zM17.5 11h.01",
  chip: "M7 7h10v10H7zM10 10h4v4h-4zM9 7V3M15 7V3M9 21v-4M15 21v-4M7 9H3M7 15H3M21 9h-4M21 15h-4",
  bug: "M8 9a4 4 0 018 0v6a4 4 0 01-8 0zM8 11h8M12 11v8M9 5L7 3M15 5l2-2M8 10L4 8M8 14H3M8 17l-4 2M16 10l4-2M16 14h5M16 17l4 2",
  ram: "M2 7h20v9H2zM6 10v3M10 10v3M14 10v3M18 10v3M5 16v3M9 16v3M15 16v3M19 16v3",
  cable: "M4 3h5v5H4zM6.5 8v7a4 4 0 008 0V9a3 3 0 016 0v12",
  mouse: "M7 9a5 5 0 0110 0v6a5 5 0 01-10 0zM12 4v6",
  keyboard: "M2 6h20v12H2zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
  wifi: "M2 9a15 15 0 0120 0M5.5 13a10 10 0 0113 0M9 16.5a5 5 0 016 0M12 20h.01",
  file: "M6 2h8l5 5v15H6zM14 2v5h5M9 13l2 2 4-4",
  sun: "M8 12a4 4 0 108 0 4 4 0 00-8 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5",
  moon: "M20 14.5A8.5 8.5 0 119.5 4a7 7 0 0010.5 10.5z",
  menu: "M3 7h18M3 17h18",
  close: "M5 5l14 14M19 5L5 19",
  mail: "M3 5h18v14H3zM3 7l9 7 9-7",
  phone: "M5 3h4l2 5-2.5 1.5a11 11 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z",
  chat: "M3 21l1.6-4.8A9 9 0 118 19.5z",
  download: "M12 3v12M7 10l5 5 5-5M4 21h16",
  external: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
  up: "M6 15l6-6 6 6",
  down: "M6 9l6 6 6-6",
  left: "M15 6l-6 6 6 6",
  right: "M9 6l6 6-6 6",
  github:
    "M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 00-1.3-3.2 4.2 4.2 0 00-.1-3.2s-1-.3-3.4 1.3a12 12 0 00-6.2 0C6.6 2.800 5.600 3.100 5.600 3.100a4.200 4.200 0 00-.1 3.200A4.600 4.600 0 004.200 9.500c0 4.600 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V21",
  linkedin: "M4 9v11M4 4.500h.01M9 20V9M9 13a4.500 4.500 0 019 0v7",
};

export default function Icon({ name, className = "size-5", strokeWidth = 1.8 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path d={paths[name]} />
    </svg>
  );
}
