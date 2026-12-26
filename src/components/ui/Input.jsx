import Label from "./Label"

function Input({
  label,
  id,
  type = "text",
  className = "",
  error,
  hint,
  fullWidth = true,
  ...props
}) {
  const inputId = id || (label ? label.replace(/\s+/g, "-").toLowerCase() : undefined)

  return (
    <div className={fullWidth ? "w-full min-w-0" : ""}>
      {label && (
        <Label htmlFor={inputId} className="mb-1.5">
          {label}
        </Label>
      )}
      <input
        id={inputId}
        type={type}
        className={[
          "w-full px-3.5 py-2.5 text-sm text-ink bg-surface-muted border border-line rounded-xl",
          "placeholder:text-ink-placeholder",
          "hover:border-line-strong hover:bg-card",
          "focus:outline-none focus:border-info focus:bg-card focus:ring-3 focus:ring-info/15",
          "transition-[border-color,box-shadow,background-color] duration-150",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          error ? "border-danger-300 focus:border-danger-500 focus:ring-danger/15" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-danger-600">{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-ink-faint">{hint}</p>}
    </div>
  )
}

export default Input
