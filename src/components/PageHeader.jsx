export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-14 pb-10">
      <p className="font-mono text-xs font-medium tracking-wider text-terracotta">
        {eyebrow}
      </p>
      <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {subtitle}
        </p>
      )}
    </section>
  );
}
