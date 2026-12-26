import Label from "./Label"

function Select({
  label,
  id,
  children,
  className = "",
  error,
  fullWidth = true,
  ...props
}) {
  const selectId = id || (label ? label.replace(/\s+/g, "-").toLowerCase() : undefined)

  return (
    <div className={fullWidth ? "w-full min-w-0" : ""}>
      {label && (
        <Label htmlFor={selectId} className="mb-1.5">
          {label}
        </Label>
      )}
      <select
        id={selectId}
        className={[
          "w-full px-3.5 py-2.5 text-sm text-ink bg-surface-muted border border-line rounded-xl",
          "hover:border-line-strong hover:bg-card",
          "focus:outline-none focus:border-info focus:bg-card focus:ring-3 focus:ring-info/15",
          "transition-[border-color,box-shadow,background-color] duration-150",
          "disabled:opacity-50 disabled:cursor-not-allowed appearance-none",
          "bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20fill%3D%22none%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20stroke%3D%22%2364748b%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%20stroke-width%3D%221.5%22%20d%3D%22m6%208%204%204%204-4%22%2F%3E%3C%2Fsvg%3E')] bg-size-[1.25rem] bg-position-[right_0.5rem_center] bg-no-repeat pr-9",
          error ? "border-danger-300 focus:border-danger-500 focus:ring-danger/15" : "",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {children}
      </select>
      {error && <p className="mt-1 text-xs text-danger-600">{error}</p>}
    </div>
  )
}

export default Select
