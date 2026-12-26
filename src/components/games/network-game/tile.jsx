import Icon from "@/components/icon";
import { DIRECTIONS } from "./board";

export default function Tile({ tile, source, endpoint, online, label, onRotate }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onRotate}
      className={`relative rounded-md bg-rack transition-colors hover:bg-rack-line ${online ? "text-cyan" : "text-[#8a8bb0]"}`}
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        style={{ transform: `rotate(${tile.turns * 90}deg)` }}
        className="absolute inset-0 size-full transition-transform duration-200"
      >
        {DIRECTIONS.filter(({ bit }) => tile.mask & bit).map(({ bit, dx, dy }) => (
          <line key={bit} x1="20" y1="20" x2={20 + dx * 21} y2={20 + dy * 21} stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
        ))}
      </svg>
      {(source || endpoint) && (
        <span
          className={`absolute inset-[22%] grid place-items-center rounded-[22%] ${source ? "bg-white text-[#12112b]" : online ? "bg-cyan text-[#12112b]" : "bg-[#8a8bb0] text-[#12112b]"}`}
        >
          <Icon name={source ? "wifi" : "monitor"} className="size-[70%]" strokeWidth={2.2} />
        </span>
      )}
    </button>
  );
}
