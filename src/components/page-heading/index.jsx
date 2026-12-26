export default function PageHeading({ title, text, children }) {
  return (
    <div className="pt-14 pb-12 sm:pt-20 sm:pb-16">
      <h1 className="max-w-4xl text-5xl sm:text-7xl">{title}</h1>
      {text && <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{text}</p>}
      {children}
    </div>
  );
}
