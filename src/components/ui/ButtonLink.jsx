import { Link } from "react-router-dom"
import Button from "./Button"

function ButtonLink({ icon: Icon, text, link, className = "" }) {
  return (
    <Button
      as={Link}
      to={link}
      variant="primary"
      size="xl"
      fullWidth
      className={`md:w-auto justify-center gap-3 ${className}`}
    >
      {Icon && (
        <span className="inline-flex items-center justify-center">
          <Icon className="size-6" strokeWidth={2} />
        </span>
      )}
      <span>{text}</span>
    </Button>
  )
}

export default ButtonLink
