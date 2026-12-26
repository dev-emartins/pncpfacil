import Button from "./Button"

function IconButton({
  icon: Icon,
  label,
  variant = "ghost",
  size = "icon",
  className = "",
  ...props
}) {
  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      aria-label={label}
      title={label}
      {...props}
    >
      {Icon && <Icon className="size-4.5" strokeWidth={1.75} />}
    </Button>
  )
}

export default IconButton
