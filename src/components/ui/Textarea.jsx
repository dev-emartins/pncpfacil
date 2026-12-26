import Label from "./Label"

function Textarea({
  label,
  id,
  className = "",
  error,
  rows = 4,
  fullWidth = true,
  ...props
}) {
  const textareaId =
    id || (label ? label.replace(/\s+/g, "-").toLowerCase() : undefined)

  return (
    <div className={fullWidth ? "w-full min-w-0" : ""}>
      {label && (
        <Label htmlFor={textareaId} className="mb-1.5">
          {label}
        </Label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className={[
          "w-full px-3.5 py-2.5 text-sm text-ink bg-surface-muted border border-line rounded-xl resize-none",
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
    </div>
  )
}

export default Textarea
