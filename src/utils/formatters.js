/** Converte Date ou string ISO/YYYY-MM-DD para o formato da API PNCP (YYYYMMDD). */
export function toApiDate(value) {
  if (!value) return ""
  if (value instanceof Date) {
    return value.toISOString().split("T")[0].replace(/-/g, "")
  }
  return String(value).replace(/-/g, "").slice(0, 8)
}

/** Formata data da API (YYYYMMDD) ou ISO para pt-BR (DD/MM/YYYY). */
export function toBrazilianDate(value) {
  if (!value) return "N/A"

  const str = String(value)

  // Formato YYYYMMDD (API PNCP)
  if (/^\d{8}$/.test(str)) {
    const year = str.slice(0, 4)
    const month = str.slice(4, 6)
    const day = str.slice(6, 8)
    return `${day}/${month}/${year}`
  }

  // ISO ou similar com 'T'
  const datePart = str.split("T")[0]
  const parts = datePart.split("-")
  if (parts.length === 3) {
    const [year, month, day] = parts
    return `${day.padStart(2, "0")}/${month.padStart(2, "0")}/${year}`
  }

  try {
    return new Date(value).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  } catch {
    return str
  }
}

/** Formata CPF (11 dígitos) ou CNPJ (14 dígitos). */
export function formatCpfCnpj(value) {
  if (!value) return "N/A"

  const digits = String(value).replace(/\D/g, "")

  if (digits.length === 11) {
    return digits.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4")
  }

  if (digits.length === 14) {
    return digits.replace(
      /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
      "$1.$2.$3/$4-$5"
    )
  }

  return String(value)
}

/** Preenche número sequencial com zeros à esquerda. */
export function formatSequencial(value, length = 5) {
  if (value == null || value === "") return "N/A"

  let num = String(value)
  if (num.includes("/")) {
    num = num.split("/")[0]
  }

  return num.padStart(length, "0")
}

/** Retorna data de hoje e N dias atrás no formato da API (YYYYMMDD). */
export function getDefaultDateRange(daysBack = 15) {
  const today = new Date()
  const past = new Date(today)
  past.setDate(today.getDate() - daysBack)

  return {
    dataInicial: toApiDate(past),
    dataFinal: toApiDate(today),
  }
}

/** Converte YYYYMMDD da API para valor de input type="date" (YYYY-MM-DD). */
export function apiDateToInput(apiDate) {
  if (!apiDate || apiDate.length !== 8) return ""
  return `${apiDate.slice(0, 4)}-${apiDate.slice(4, 6)}-${apiDate.slice(6, 8)}`
}

/** Formata valor monetário em BRL. */
export function formatCurrency(value) {
  if (value == null || value === "") return "N/A"
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

/** Formata data/hora completa em pt-BR. */
export function formatDateTime(date) {
  if (!date) return "N/A"
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(date))
}

/** Formata data/hora adicionando 1 minuto (ajuste de fuso usado na API). */
export function formatDateTimePlusOneMinute(date) {
  if (!date) return "N/A"
  const d = new Date(date)
  d.setTime(d.getTime() + 60_000)
  return formatDateTime(d)
}

/**
 * Extrai cnpj, anoCompra, sequencialCompra e sequencialAta a partir dos
 * números de controle do PNCP (ex.: 01612781000138-1-000021/2022-000001).
 * Usado para montar a rota e a URL de detalhe da ata.
 */
export function parsePncpAtaIds(item) {
  if (!item) return null

  const controleAta =
    item.numeroControlePNCPAta ||
    item.numeroControlePNCP ||
    item.numeroControlePncp ||
    ""
  const controleCompra =
    item.numeroControlePNCPCompra ||
    item.numeroControlePncpCompra ||
    ""

  // Formato completo da ata: {cnpj}-{unidade}-{seqCompra}/{ano}-{seqAta}
  const full = String(controleAta).match(
    /^(\d{14})-\d+-(\d+)\/(\d{4})-(\d+)$/
  )
  if (full) {
    return {
      cnpj: full[1],
      sequencialCompra: String(Number(full[2])),
      anoCompra: full[3],
      sequencialAta: String(Number(full[4])),
    }
  }

  // Só a compra + sequencial da ata em campo separado
  const compra = String(controleCompra).match(/^(\d{14})-\d+-(\d+)\/(\d{4})$/)
  if (compra) {
    const seqAta =
      item.sequencialAta ??
      item.numeroAtaRegistroPreco ??
      item.numeroAta
    if (seqAta == null || seqAta === "") return null
    return {
      cnpj: compra[1],
      sequencialCompra: String(Number(compra[2])),
      anoCompra: compra[3],
      sequencialAta: String(Number(String(seqAta).replace(/\D/g, "") || seqAta)),
    }
  }

  // Fallback com campos soltos (quando existirem)
  const cnpj = item.cnpjOrgao || item.orgaoEntidade?.cnpj
  const ano = item.anoCompra || item.ano
  const seqCompra = item.sequencialCompra || item.sequencial
  const seqAta = item.sequencialAta || item.numeroAtaRegistroPreco
  if (cnpj && ano && seqCompra != null && seqAta != null) {
    return {
      cnpj: String(cnpj).replace(/\D/g, ""),
      anoCompra: String(ano),
      sequencialCompra: String(Number(seqCompra)),
      sequencialAta: String(Number(String(seqAta).replace(/\D/g, "") || seqAta)),
    }
  }

  return null
}
