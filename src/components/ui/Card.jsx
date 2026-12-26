function Card({ children, className = "", hover = false, padding = true, as: Component = "div", ...props }) {
  const classes = [
    "w-full bg-card rounded-2xl border border-line/80 shadow-sm",
    hover ? "hover:shadow-md hover:border-line-strong/80 transition-all duration-200" : "",
    padding ? "" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  )
}

function CardHeader({ children, className = "", centered = false }) {
  return (
    <div
      className={[
        "px-5 sm:px-6 pt-5 sm:pt-6 pb-0",
        centered ? "text-center" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  )
}

function CardTitle({ children, as: Component = "h2", className = "", size = "md" }) {
  const sizes = {
    sm: "text-base sm:text-lg font-semibold text-ink-secondary",
    md: "text-lg sm:text-xl font-bold text-ink tracking-tight",
    lg: "text-xl sm:text-2xl font-bold text-ink tracking-tight",
    xl: "text-2xl sm:text-3xl font-bold text-ink tracking-tight",
  }

  return (
    <Component className={[sizes[size] || sizes.md, className].filter(Boolean).join(" ")}>
      {children}
    </Component>
  )
}

function CardBody({ children, className = "", padding = true }) {
  return (
    <div
      className={[
        padding ? "p-5 sm:p-6" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  )
}

function CardFooter({ children, className = "" }) {
  return (
    <div
      className={[
        "px-5 sm:px-6 pb-5 sm:pb-6 pt-0 flex items-center gap-3",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  )
}

export { Card, CardHeader, CardTitle, CardBody, CardFooter }
export default Card
