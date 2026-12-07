import { cn } from "@/lib/utils";

export function Card({ children, className = "", hover = true, as: Tag = "div", ...props }) {
  return (
    <Tag className={cn("card", hover && "card-hover", className)} {...props}>
      {children}
    </Tag>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  external = false,
  type = "button",
  ...props
}) {
  const variants = {
    primary:
      "bg-accent text-background border-accent hover:bg-accent-hover hover:border-accent-hover",
    secondary:
      "bg-surface text-text-primary border-border-strong hover:bg-surface-alt hover:border-text-tertiary",
    ghost:
      "bg-transparent border-transparent text-text-secondary hover:text-text-primary hover:bg-surface-alt",
  };

  const sizes = {
    sm: "px-3.5 py-2 text-sm",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-[15px]",
  };

  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-button border font-medium transition-colors duration-200",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export function SectionHeading({ index, label, title, description, className = "" }) {
  return (
    <div className={cn("mb-12 max-w-2xl md:mb-14", className)}>
      <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
        {index && <span className="text-text-tertiary">{index}</span>}
        {label}
        <span className="h-px w-10 bg-accent/40" aria-hidden="true" />
      </p>
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-text-secondary">{description}</p>
      )}
    </div>
  );
}

export function StatusPill({ status }) {
  const merged = status === "merged";
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
        merged
          ? "border-merged/30 bg-merged/10 text-merged"
          : "border-pending/30 bg-pending/10 text-pending"
      )}
    >
      <span
        className={cn("h-1.5 w-1.5 rounded-full", merged ? "bg-merged" : "bg-pending")}
        aria-hidden="true"
      />
      {merged ? "Merged" : "In review"}
    </span>
  );
}
