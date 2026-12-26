const variants = {
  default: "bg-surface text-ink-muted",
  success: "bg-accent-50 text-accent-700",
  danger: "bg-danger-50 text-danger-700",
  warning: "bg-warning-50 text-warning-800",
  info: "bg-info-50 text-info-700",
  neutral: "bg-primary text-ink-inverse",
}

function Badge({ children, variant = "default", className = "", icon: Icon }) {
  return (
    <span
      className={[
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold",
        variants[variant] || variants.default,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {Icon && <Icon className="size-3.5" strokeWidth={2.5} />}
      {children}
    </span>
  )
}

export default Badge
