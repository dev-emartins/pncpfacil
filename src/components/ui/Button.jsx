const variants = {
  primary:
    "bg-primary text-ink-inverse hover:bg-primary-hover shadow-sm hover:shadow-md border border-transparent",
  secondary:
    "bg-card text-ink border border-line hover:bg-surface-muted hover:border-line-strong shadow-sm",
  outline:
    "bg-transparent text-ink-muted border border-line hover:bg-surface-muted hover:border-line-strong",
  ghost:
    "bg-transparent text-ink-soft hover:bg-surface hover:text-ink border border-transparent",
  danger:
    "bg-danger text-ink-inverse hover:bg-danger-700 border border-transparent shadow-sm",
  soft:
    "bg-surface text-ink-secondary hover:bg-primary-200 border border-transparent",
}

const sizes = {
  sm: "h-8 px-3 text-xs gap-1.5 rounded-full",
  md: "h-10 px-4 text-sm gap-2 rounded-full",
  lg: "h-11 px-6 text-sm gap-2 rounded-full",
  xl: "h-12 px-6 text-base gap-2.5 rounded-2xl",
  icon: "size-9 p-0 rounded-full",
  "icon-sm": "size-8 p-0 rounded-full",
  "icon-lg": "size-10 p-0 rounded-full",
}

function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  loading = false,
  icon: Icon,
  iconRight: IconRight,
  fullWidth = false,
  as: Component = "button",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center font-medium transition-all duration-150 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-2"

  const classes = [
    base,
    variants[variant] || variants.primary,
    sizes[size] || sizes.md,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <Component
      type={Component === "button" ? type : undefined}
      disabled={disabled || loading}
      className={classes}
      {...props}
    >
      {loading ? (
        <span className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        Icon && <Icon className="size-4 shrink-0" strokeWidth={2} />
      )}
      {children}
      {IconRight && !loading && (
        <IconRight className="size-4 shrink-0" strokeWidth={2} />
      )}
    </Component>
  )
}

export default Button
