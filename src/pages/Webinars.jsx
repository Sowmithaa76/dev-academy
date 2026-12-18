import { Link } from "react-router-dom";
import Button from "../components/Button";
import CodeWindow from "../components/CodeWindow";
import TrackCard from "../components/TrackCard";
import WebinarBanner from "../components/WebinarBanner";
import { campuses, courses, learningSteps } from "../data";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="font-mono text-xs font-medium tracking-wider text-terracotta">
            {"// learn to code, get hired"}
          </p>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl">
            Learn to code the way you think. Get hired with a plan.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Full-stack lessons, real projects and job-search coaching — taught by
            working developers for students and career switchers.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button to="/courses" variant="dark">
              Explore courses
            </Button>
            <Button to="/webinars" variant="outline">
              Next free webinar <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>

        <CodeWindow />
      </section>

      {/* Campus Trust Bar */}
      <section className="border-y border-border-warm bg-sand">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-sm">
          <span className="font-medium text-muted">Sessions held at</span>
          <div className="flex flex-wrap items-center gap-6 font-mono text-xs font-medium text-ink sm:text-sm">
            {campuses.map((campus) => (
              <span key={campus}>{campus}</span>
            ))}
            <span className="text-muted">+ online webinars</span>
          </div>
        </div>
      </section>

      {/* Four Tracks */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="max-w-xl font-display text-3xl font-bold text-ink sm:text-4xl">
            Four tracks, from first route to first offer.
          </h2>
          <Link
            to="/courses"
            className="text-sm font-semibold text-terracotta hover:underline"
          >
            See all courses →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      </section>

      {/* How Learning Works */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          How learning works here
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {learningSteps.map((item) => (
            <div key={item.step} className="border-t-2 border-ink pt-5">
              <p className="font-mono text-xs font-medium text-terracotta">
                {item.step}
              </p>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Webinar Banner */}
      <WebinarBanner />

      {/* Community CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-border-warm bg-white p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Learn alongside 2,500+ students in our community.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Doubts, job leads, session updates and resources — all in one
              community group.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button to="/contact" variant="primary">
              Join the group
            </Button>
            <Button to="/courses" variant="outline">
              Watch free lessons
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
