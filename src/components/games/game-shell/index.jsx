// Bütün oyunların ortak çerçevesi: üstte skorlar, ortada alan, gerekirse başlangıç/bitiş ekranı.
export default function GameShell({ stats, overlay, controls, children }) {
  return (
    <div className="rounded-2xl bg-rack p-4 text-white sm:p-7">
      <dl className="mb-5 flex justify-between gap-4 px-1">
        {stats.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-sm text-white/70">{label}</dt>
            <dd className="font-display text-2xl font-extrabold tabular-nums">{value ?? "–"}</dd>
          </div>
        ))}
      </dl>
      <div className="relative mx-auto max-w-lg">
        {children}
        {overlay && (
          <div className="absolute inset-0 z-10 grid place-content-center justify-items-center gap-5 rounded-xl bg-[#0b0b22]/85 p-6 text-center">
            {overlay}
          </div>
        )}
      </div>
      {controls && <div className="mx-auto mt-5 max-w-lg">{controls}</div>}
    </div>
  );
}

export function GameButton({ className = "", ...props }) {
  return (
    <button
      type="button"
      className={`min-h-12 rounded-full bg-cyan px-7 font-semibold text-[#12112b] transition-colors hover:bg-white ${className}`}
      {...props}
    />
  );
}

export function GameMessage({ children }) {
  return (
    <p role="status" className="font-display text-3xl leading-tight font-extrabold">
      {children}
    </p>
  );
}
