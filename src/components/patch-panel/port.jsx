import Icon from "@/components/icon";

export default function Port({ port, selected, onSelect }) {
  return (
    <button
      type="button"
      role="tab"
      id={`port-${port.slug}`}
      aria-selected={selected}
      aria-controls="service-panel"
      aria-label={port.label}
      tabIndex={selected ? 0 : -1}
      onClick={onSelect}
      className={`group flex flex-col items-center gap-3 rounded-lg transition-colors ${selected ? "text-white" : "text-white/70 hover:text-white"}`}
    >
      <Icon name={port.icon} className="size-6 sm:hidden" />
      <span className="hidden text-center text-sm leading-tight font-medium sm:block lg:text-base">{port.label}</span>
      <span className="relative mt-auto grid h-11 w-11 place-items-end rounded-md border-2 border-rack-line bg-[#0b0b22] group-hover:border-white/50 sm:h-14 sm:w-16">
        <span
          className={`absolute top-1.5 right-1.5 size-1.5 rounded-full transition-colors ${selected ? "bg-led shadow-[0_0_8px_var(--led)]" : "bg-white/25"}`}
        />
        {/* RJ45 yuvası: üstte sekiz pin, altta tırnak boşluğu */}
        <span className="mx-auto h-6 w-7 bg-[repeating-linear-gradient(90deg,#d9b24c_0_1.5px,transparent_1.5px_4px)] bg-size-[100%_7px] bg-no-repeat sm:h-8 sm:w-9" />
        <span
          className={`absolute bottom-0 left-1/2 w-5 -translate-x-1/2 rounded-t-sm bg-cyan transition-[height] duration-300 sm:w-7 ${selected ? "h-5 sm:h-6" : "h-0"}`}
        />
      </span>
    </button>
  );
}
