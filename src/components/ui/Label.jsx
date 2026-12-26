function Label({ children, className = "", htmlFor, required = false, ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={[
        "block text-xs font-medium text-ink-faint tracking-wide",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
      {required && <span className="text-danger-500 ml-0.5">*</span>}
    </label>
  )
}

export default Label
