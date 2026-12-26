import { Input } from "@/components/ui"

function CnpjField({ value, onChange, label = "CNPJ do Órgão (opcional)" }) {
  return (
    <div className="w-full md:flex-1 min-w-0">
      <Input
        type="text"
        label={label}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, "").slice(0, 14))}
        placeholder="Somente números"
        maxLength={14}
        inputMode="numeric"
      />
    </div>
  )
}

export default CnpjField
