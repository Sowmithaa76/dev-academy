import { Link } from "react-router-dom";
import Button from "./Button";

export default function TrackCard({ track, showMeta = false, onEnroll }) {
  const dark = track.dark;

  return (
    <div
      className={`flex flex-col justify-between rounded-2xl border p-6 transition-transform hover:-translate-y-0.5 ${
        dark
          ? "border-charcoal bg-charcoal text-cream"
          : "border-border-warm bg-white text-ink"
      }`}
    >
      <div>
        <p
          className={`font-mono text-xs font-medium tracking-wider ${
            dark ? "text-amber-warm" : "text-terracotta"
          }`}
        >
          {track.code}
        </p>
        <h3 className="mt-3 font-display text-xl font-bold">{track.title}</h3>
        <p
          className={`mt-2.5 text-sm leading-relaxed ${
            dark ? "text-cream/75" : "text-muted"
          }`}
        >
          {track.description}
        </p>
      </div>

      {showMeta ? (
        <div className="mt-6 flex items-center justify-between border-t border-current/10 pt-4">
          <div>
            <p className="font-mono text-xs opacity-70">{track.duration}</p>
            <p className="font-display text-lg font-bold">{track.price}</p>
          </div>
          <Button
            variant={dark ? "amber" : "dark"}
            className="px-4 py-2 text-xs"
            onClick={() => onEnroll?.(track)}
          >
            Enroll
          </Button>
        </div>
      ) : (
        <Link
          to={`/courses?track=${encodeURIComponent(track.category)}`}
          className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline ${
            dark ? "text-amber-warm" : "text-terracotta"
          }`}
        >
          Explore track <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  );
}
