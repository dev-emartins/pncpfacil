const variants = {
  error: {
    box: "bg-danger-50 border-danger-100 text-danger-700",
    badge: "bg-danger-100 text-danger-600",
    mark: "!",
  },
  warning: {
    box: "bg-warning-50 border-warning-100 text-warning-800",
    badge: "bg-warning-100 text-warning-700",
    mark: "i",
  },
  info: {
    box: "bg-info-50 border-info-100 text-info-700",
    badge: "bg-info-100 text-info-600",
    mark: "i",
  },
  success: {
    box: "bg-accent-50 border-accent-100 text-accent-700",
    badge: "bg-accent-100 text-accent-700",
    mark: "✓",
  },
}

function Alert({ children, variant = "info", className = "", role }) {
  if (!children) return null

  const v = variants[variant] || variants.info

  return (
    <div
      className={[
        "w-full flex items-start gap-3 p-4 rounded-2xl border text-sm",
        v.box,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      role={role || (variant === "error" ? "alert" : undefined)}
    >
      <span
        className={[
          "mt-0.5 size-5 shrink-0 rounded-full flex items-center justify-center text-xs font-bold",
          v.badge,
        ].join(" ")}
      >
        {v.mark}
      </span>
      <div className="leading-relaxed flex-1">{children}</div>
    </div>
  )
}

export default Alert
