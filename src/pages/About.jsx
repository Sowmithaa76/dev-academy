import PageHeader from "../components/PageHeader";
import { beliefs, campuses, mentorTimeline } from "../data";

const MENTOR_AVATAR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MDAgNDAwIiBmaWxsPSJub25lIj4KICA8cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgcng9IjI0IiBmaWxsPSIjRjJFREU0Ii8+CiAgPGNpcmNsZSBjeD0iMjAwIiBjeT0iMTU1IiByPSI1OCIgZmlsbD0iIzE0MTYxQSIvPgogIDxwYXRoIGQ9Ik05NiAzNDBjMC01Ny40IDQ2LjYtMTA0IDEwNC0xMDRzMTA0IDQ2LjYgMTA0IDEwNCIgZmlsbD0iIzE0MTYxQSIvPgogIDxyZWN0IHg9IjE0OCIgeT0iMzAyIiB3aWR0aD0iMTA0IiBoZWlnaHQ9IjI0IiByeD0iMTIiIGZpbGw9IiNDODQ2MEMiLz4KICA8dGV4dCB4PSIyMDAiIHk9IjMxOCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI0ZBRjhGNSIgZm9udC1mYW1pbHk9Im1vbm9zcGFjZSIgZm9udC1zaXplPSIxMSIgZm9udC13ZWlnaHQ9IjYwMCI+Jmx0O21lbnRvciAvJmd0OzwvdGV4dD4KPC9zdmc+Cg==";

export default function About() {
  return (
    <div>
      <PageHeader
        eyebrow="// 04 · ABOUT"
        title="Teaching developers how systems actually work — and how hiring actually works."
        subtitle="DevPath Academy was built to bridge the gap between college coursework and production engineering."
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-20 lg:grid-cols-12">
        <div className="rounded-2xl border border-border-warm bg-white p-6 lg:col-span-5">
          <img
            src={MENTOR_AVATAR}
            alt="Lead Mentor at DevPath Academy"
            className="w-full rounded-xl object-cover"
          />
          <h2 className="mt-5 font-display text-2xl font-bold text-ink">
            Karthik Raman
          </h2>
          <p className="font-mono text-xs text-terracotta">
            FOUNDER &amp; LEAD MENTOR
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Full-stack engineer and educator focused on helping students build
            real Node, MongoDB, and React projects without drowning in tutorial
            hell.
          </p>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {mentorTimeline.map((item) => (
            <div
              key={item.period}
              className="rounded-2xl border border-border-warm bg-white p-6"
            >
              <p className="font-mono text-xs font-medium text-terracotta">
                {item.period}
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">
                {item.role}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border-warm bg-sand">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            What we believe
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {beliefs.map((item) => (
              <div key={item.title} className="border-t-2 border-ink pt-5">
                <h3 className="font-display text-lg font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-2xl font-bold text-ink">
          Campus sessions &amp; partners
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {campuses.map((campus) => (
            <div
              key={campus}
              className="rounded-2xl border border-border-warm bg-white p-6"
            >
              <p className="font-mono text-xs text-terracotta">CAMPUS PARTNER</p>
              <p className="mt-2 font-display text-lg font-bold text-ink">
                {campus}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
