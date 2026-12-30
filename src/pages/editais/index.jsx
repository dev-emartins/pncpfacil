import { useState, useCallback } from "react"
import {
  Pagination,
  SkeletonLoader,
  ErrorMessage,
  DateRangeFields,
  CnpjField,
  ModalidadeSelect,
  ResultCard,
  SearchPanel,
} from "@/components/common"
import { fetchContratacoes } from "@/api/pncpClient"
import { usePncpSearch } from "@/hooks/usePncpSearch"
import {
  formatCpfCnpj,
  formatSequencial,
  toBrazilianDate,
} from "@/utils/formatters"
import { MODALIDADE_PREGAO_ELETRONICO } from "@/constants/modalidades"

function Notices() {
  const [filters, setFilters] = useState({
    dataInicial: "",
    dataFinal: "",
    cnpj: "",
    modalidade: MODALIDADE_PREGAO_ELETRONICO,
  })

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const fetcher = useCallback(
    ({ pagina }) =>
      fetchContratacoes({
        dataInicial: filters.dataInicial,
        dataFinal: filters.dataFinal,
        codigoModalidadeContratacao: filters.modalidade,
        cnpj: filters.cnpj,
        pagina,
      }),
    [filters]
  )

  const { items, loading, erro, pagina, totalPaginas, search, goToPage } =
    usePncpSearch(fetcher)

  const hasCnpj = String(filters.cnpj || "").replace(/\D/g, "").length === 14
  const modeHint = hasCnpj
    ? "Busca por vigência de edital no órgão informado (CNPJ)."
    : "Sem CNPJ: busca editais incluídos ou atualizados no período (atualização global)."

  const handleSubmit = (e) => {
    e.preventDefault()
    search(1)
  }

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <SearchPanel title="Consultar Contratações" onSubmit={handleSubmit}>
        <DateRangeFields
          dataInicial={filters.dataInicial}
          dataFinal={filters.dataFinal}
          onChange={handleFilterChange}
        />
        <ModalidadeSelect
          value={filters.modalidade}
          onChange={(v) => handleFilterChange("modalidade", v)}
        />
        <CnpjField
          value={filters.cnpj}
          onChange={(v) => handleFilterChange("cnpj", v)}
        />
      </SearchPanel>

      <p className="w-full text-center text-xs text-ink-faint -mt-3 px-2">
        {modeHint}
      </p>

      <ErrorMessage message={erro} />
      {loading && <SkeletonLoader />}

      {!loading && items.length > 0 && (
        <div className="w-full flex flex-col gap-5">
          <div className="w-full bg-card rounded-2xl border border-line/80 shadow-sm px-5 py-4">
            <h2 className="text-base sm:text-lg font-semibold text-ink-secondary text-center">
              Editais encontrados
              {filters.dataInicial && filters.dataFinal && (
                <span className="block text-sm font-normal text-ink-faint mt-1">
                  {toBrazilianDate(filters.dataInicial)} a{" "}
                  {toBrazilianDate(filters.dataFinal)}
                  {hasCnpj ? " · filtro por vigência + CNPJ" : " · por atualização"}
                </span>
              )}
            </h2>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item, index) => (
              <ResultCard
                key={`${item.orgaoEntidade?.cnpj}-${item.anoCompra}-${item.sequencialCompra}-${index}`}
                to={`/editais/detalhes/${item.orgaoEntidade?.cnpj}/${item.anoCompra}/${item.sequencialCompra}`}
              >
                <p>
                  <strong className="text-ink">{item.tipoInstrumentoConvocatorioNome || "N/A"} nº: </strong>
                  {formatSequencial(item.numeroCompra)}/{item.anoCompra || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">Processo nº </strong>
                  {formatSequencial(item.processo)}/{item.anoCompra || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">Modalidade: </strong>
                  {item.modalidadeNome}
                </p>
                <p>
                  <strong className="text-ink">Órgão: </strong>
                  {item.orgaoEntidade?.razaoSocial || "N/A"}/
                  {item.unidadeOrgao?.ufSigla || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">CNPJ nº: </strong>
                  {formatCpfCnpj(item.orgaoEntidade?.cnpj)}
                </p>
                <p className="text-justify">
                  <strong className="text-ink">Objeto:</strong> {item.objetoCompra || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">Data da Publicação: </strong>
                  {toBrazilianDate(item.dataPublicacaoPncp)}
                </p>
              </ResultCard>
            ))}
          </ul>

          <Pagination
            pagina={pagina}
            totalPaginas={totalPaginas}
            loading={loading}
            onPageChange={goToPage}
          />
        </div>
      )}
    </div>
  )
}

export default Notices
