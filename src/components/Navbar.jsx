import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { navLinks } from "../data";
import Button from "./Button";

const LOGO_SRC =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzNiAzNiIgZmlsbD0ibm9uZSI+CiAgPHJlY3Qgd2lkdGg9IjM2IiBoZWlnaHQ9IjM2IiByeD0iOSIgZmlsbD0iIzE0MTYxQSIvPgogIDx0ZXh0IHg9IjE4IiB5PSIyMyIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZmlsbD0iI0ZBRjhGNSIgZm9udC1mYW1pbHk9Im1vbm9zcGFjZSIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9IjcwMCI+e2R9PC90ZXh0Pgo8L3N2Zz4K";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-warm/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <img src={LOGO_SRC} alt="DevPath Academy logo" className="h-9 w-9" />
          <span className="font-display text-lg font-bold text-ink">
            DevPath Academy
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-terracotta" : "text-muted hover:text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button to="/contact" variant="primary" className="px-5 py-2.5">
            Join the community
          </Button>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="rounded-lg border border-border-warm px-3 py-1.5 text-sm font-medium text-ink md:hidden"
          aria-expanded={open}
          aria-label="Toggle navigation menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav
          className="flex flex-col gap-3 border-t border-border-warm bg-cream px-6 py-4 md:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `py-1.5 text-sm font-medium ${
                  isActive ? "text-terracotta" : "text-ink"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Button
            to="/contact"
            variant="primary"
            onClick={() => setOpen(false)}
            className="mt-2 w-full"
          >
            Join the community
          </Button>
        </nav>
      )}
    </header>
  );
}
