import { featuredWebinar } from "../data";
import Button from "./Button";

const DOT_PATTERN =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%3e%3ccircle%20cx='2'%20cy='2'%20r='1.2'%20fill='%23FFFFFF'%20fill-opacity='0.07'/%3e%3c/svg%3e";

export default function WebinarBanner() {
  return (
    <section
      className="bg-charcoal text-cream"
      style={{ backgroundImage: `url(${DOT_PATTERN})` }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-16 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-amber-warm">
            {featuredWebinar.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
            {featuredWebinar.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-cream/75 sm:text-base">
            {featuredWebinar.subtitle}
          </p>
        </div>
        <Button to="/webinars" variant="amber" className="shrink-0">
          Reserve your seat
        </Button>
      </div>
    </section>
  );
}
