import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import { Card, CardBody } from "@/components/ui"

function ResultCard({ to, children }) {
  const body = (
    <Card hover className="h-full group relative border-l-4 border-l-primary hover:border-l-signal hover:-translate-y-0.5">
      <CardBody className="pr-10">
        <div className="result space-y-1.5 text-sm text-ink-muted leading-relaxed">
          {children}
        </div>
        {to && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 size-8 inline-flex items-center justify-center rounded-full bg-primary-100 text-primary group-hover:bg-signal group-hover:text-ink transition-colors">
            <ChevronRight className="size-4" strokeWidth={2.5} />
          </span>
        )}
      </CardBody>
    </Card>
  )

  if (to) {
    return (
      <li>
        <Link
          to={to}
          className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-info focus-visible:ring-offset-2 rounded-2xl"
        >
          {body}
        </Link>
      </li>
    )
  }

  return <li>{body}</li>
}

export default ResultCard
