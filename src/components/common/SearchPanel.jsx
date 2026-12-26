import { Card, CardBody, CardTitle, Button } from "@/components/ui"

function SearchPanel({ title, onSubmit, children, submitLabel = "Buscar" }) {
  return (
    <Card>
      <CardBody className="sm:p-7">
        <CardTitle as="h1" size="lg" className="text-center mb-6">
          {title}
        </CardTitle>
        <form
          onSubmit={onSubmit}
          className="flex flex-col md:flex-row md:items-end gap-4 md:gap-3"
        >
          {children}
          <div className="w-full md:w-auto flex items-end shrink-0">
            <Button type="submit" fullWidth className="md:w-auto min-w-30">
              {submitLabel}
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  )
}

export default SearchPanel
