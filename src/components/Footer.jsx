import { Link } from "react-router-dom";
import { navLinks, socialLinks } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-border-warm bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center">
        <p>© 2026 DevPath Academy · All rights reserved</p>
        <div className="flex flex-wrap items-center gap-6">
          {navLinks.map((item) => (
            <Link key={item.to} to={item.to} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
          <span className="hidden text-border-warm sm:inline">|</span>
          {socialLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
