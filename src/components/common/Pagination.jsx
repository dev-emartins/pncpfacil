import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui"

function Pagination({ pagina, totalPaginas, loading, onPageChange }) {
  if (totalPaginas <= 1) return null

  return (
    <div className="flex justify-center items-center gap-3 mt-2">
      <Button
        variant="secondary"
        size="md"
        disabled={pagina <= 1 || loading}
        onClick={() => onPageChange(pagina - 1)}
        icon={ChevronLeft}
      >
        Anterior
      </Button>

      <span className="text-sm font-medium text-ink-soft tabular-nums px-2">
        {pagina} <span className="text-ink-placeholder">/</span> {totalPaginas}
      </span>

      <Button
        variant="secondary"
        size="md"
        disabled={pagina >= totalPaginas || loading}
        onClick={() => onPageChange(pagina + 1)}
        iconRight={ChevronRight}
      >
        Próxima
      </Button>
    </div>
  )
}

export default Pagination
