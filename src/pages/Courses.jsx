import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Button from "../components/Button";
import PageHeader from "../components/PageHeader";
import TrackCard from "../components/TrackCard";
import { acceleratorWeeks, coursePerks, courses } from "../data";

const CHECK_ICON =
  "data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2020%2020'%20fill='none'%20stroke='%23C8460C'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3cpath%20d='M4.5%2010.5l3.5%203.5%207.5-8'/%3e%3c/svg%3e";

const CATEGORIES = ["All", "Backend", "Database", "Frontend", "Career"];

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get("track") || "All";
  const [activeTab, setActiveTab] = useState(
    CATEGORIES.includes(initialParam) ? initialParam : "All"
  );
  const [selectedCourse, setSelectedCourse] = useState(null);

  const visibleCourses =
    activeTab === "All"
      ? courses
      : courses.filter((item) => item.category === activeTab);

  const handleSelectTab = (category) => {
    setActiveTab(category);
    setSearchParams(category === "All" ? {} : { track: category });
  };

  return (
    <div>
      <PageHeader
        eyebrow="// 02 · COURSES"
        title="Structured tracks built for real-world developer roles."
        subtitle="Pick a single skill track or follow the full-stack roadmap from backend routes to your first offer."
      />

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Course categories"
        >
          {CATEGORIES.map((category) => {
            const isSelected = activeTab === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectTab(category)}
                className={`cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                  isSelected
                    ? "bg-ink text-cream"
                    : "border border-border-warm bg-white text-muted hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {selectedCourse && (
          <div className="mt-6 flex items-center justify-between rounded-xl border border-terracotta/30 bg-terracotta/10 px-5 py-3 text-sm text-ink">
            <span>
              Selected <strong>{selectedCourse.title}</strong> (
              {selectedCourse.price}) — head to{" "}
              <Link
                to="/contact"
                className="font-semibold text-terracotta underline"
              >
                Contact
              </Link>{" "}
              or register in our next webinar to complete enrollment.
            </span>
            <button
              type="button"
              onClick={() => setSelectedCourse(null)}
              className="ml-4 cursor-pointer text-xs font-semibold text-muted hover:text-ink"
            >
              Dismiss
            </button>
          </div>
        )}

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleCourses.map((track) => (
            <TrackCard
              key={track.id}
              track={track}
              showMeta
              onEnroll={setSelectedCourse}
            />
          ))}
        </div>
      </section>

      {/* Elite Job Accelerator */}
      <section className="border-y border-border-warm bg-charcoal text-cream">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-amber-warm">
                30-DAY MENTORSHIP
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold">
                Elite Job Accelerator
              </h2>
              <p className="mt-2 max-w-xl text-sm text-cream/75">
                A focused 4-week sprint for final-year students and freshers
                ready to convert skills into interviews.
              </p>
            </div>
            <Button to="/contact" variant="amber">
              Apply for mentorship
            </Button>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {acceleratorWeeks.map((item) => (
              <div
                key={item.week}
                className="rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <p className="font-mono text-xs text-amber-warm">{item.week}</p>
                <h3 className="mt-2 font-display text-lg font-bold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/70">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-2xl font-bold text-ink">
          Every course includes
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coursePerks.map((perk) => (
            <div
              key={perk}
              className="flex items-center gap-3 rounded-xl border border-border-warm bg-white p-4 text-sm font-medium text-ink"
            >
              <img
                src={CHECK_ICON}
                alt=""
                className="h-5 w-5 shrink-0"
              />
              <span>{perk}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
