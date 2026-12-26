import { Input } from "@/components/ui"

function DateRangeFields({ dataInicial, dataFinal, onChange, required = true }) {
  return (
    <>
      <div className="w-full md:flex-1 min-w-0">
        <Input
          type="date"
          label="Data Inicial"
          value={dataInicial}
          onChange={(e) => onChange("dataInicial", e.target.value)}
          required={required}
        />
      </div>
      <div className="w-full md:flex-1 min-w-0">
        <Input
          type="date"
          label="Data Final"
          value={dataFinal}
          onChange={(e) => onChange("dataFinal", e.target.value)}
          required={required}
        />
      </div>
    </>
  )
}

export default DateRangeFields
