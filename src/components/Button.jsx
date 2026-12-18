import { Link } from "react-router-dom";

const VARIANTS = {
  primary: "bg-terracotta text-white hover:bg-terracotta-hover",
  dark: "bg-ink text-cream hover:bg-charcoal/90",
  amber: "bg-amber-warm text-ink hover:bg-amber-warm/90",
  outline:
    "border border-ink/20 bg-transparent text-ink hover:border-ink hover:bg-ink/5",
};

export default function Button({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors cursor-pointer ${
    VARIANTS[variant] || VARIANTS.primary
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
