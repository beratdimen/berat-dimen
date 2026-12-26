export default function ServiceSteps({ title, steps }) {
  return (
    <section>
      <h2 className="text-3xl sm:text-4xl">{title}</h2>
      <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
        {steps.map(([name, text], index) => (
          <li key={name} className="relative lg:pr-8">
            {/* Adımları birbirine bağlayan kablo */}
            {index < steps.length - 1 && (
              <span aria-hidden="true" className="absolute top-4 left-9 hidden h-1.5 w-[calc(100%-2.25rem)] bg-blue lg:block" />
            )}
            <span className="relative grid size-9 place-items-center rounded-md bg-blue font-display font-extrabold text-white">{index + 1}</span>
            <h3 className="mt-5 text-xl">{name}</h3>
            <p className="mt-2 text-muted">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
