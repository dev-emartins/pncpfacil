import { MODALIDADES } from "@/constants/modalidades"
import { Select } from "@/components/ui"

function ModalidadeSelect({ value, onChange }) {
  return (
    <div className="w-full md:flex-1 min-w-0">
      <Select
        label="Modalidade"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      >
        {MODALIDADES.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  )
}

export default ModalidadeSelect
