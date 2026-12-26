import { createContext, useContext } from "react"

const ToggleCtx = createContext(null)

function Group({ children, value, onChange, className = "" }) {
  return (
    <ToggleCtx.Provider value={{ value, onChange }}>
      <div
        role="group"
        className={[
          "inline-flex items-center gap-1 p-1 rounded-full bg-surface",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>
    </ToggleCtx.Provider>
  )
}

function ToggleButton({
  children,
  value,
  icon: Icon,
  className = "",
  disabled = false,
  ...props
}) {
  const ctx = useContext(ToggleCtx)
  const isActive = ctx?.value === value

  return (
    <button
      type="button"
      role="radio"
      aria-checked={isActive}
      disabled={disabled}
      onClick={() => ctx?.onChange?.(value)}
      className={[
        "inline-flex items-center justify-center gap-1.5 h-8 px-3.5 rounded-full text-sm font-medium transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-1",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        isActive
          ? "bg-card text-ink shadow-sm"
          : "text-ink-soft hover:text-ink hover:bg-card/60",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {Icon && <Icon className="size-3.5" strokeWidth={2} />}
      {children}
    </button>
  )
}

ToggleButton.Group = Group

export default ToggleButton
