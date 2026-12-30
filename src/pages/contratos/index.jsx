import { useState, useCallback } from "react"
import {
  Pagination,
  SkeletonLoader,
  ErrorMessage,
  DateRangeFields,
  CnpjField,
  ResultCard,
  SearchPanel,
} from "@/components/common"
import { fetchContratos } from "@/api/pncpClient"
import { usePncpSearch } from "@/hooks/usePncpSearch"
import {
  formatCpfCnpj,
  formatSequencial,
  toBrazilianDate,
} from "@/utils/formatters"

function Contract() {
  const [filters, setFilters] = useState({
    dataInicial: "",
    dataFinal: "",
    cnpj: "",
  })

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const fetcher = useCallback(
    ({ pagina }) =>
      fetchContratos({
        dataInicial: filters.dataInicial,
        dataFinal: filters.dataFinal,
        cnpj: filters.cnpj,
        pagina,
      }),
    [filters]
  )

  const { items, loading, erro, pagina, totalPaginas, search, goToPage } = usePncpSearch(fetcher)

  const hasCnpj = String(filters.cnpj || "").replace(/\D/g, "").length === 14
  const modeHint = hasCnpj
    ? "Busca por vigência de contratos no órgão informado (CNPJ)."
    : "Sem CNPJ: busca contratos incluídos ou atualizados no período (atualização global)."

  const handleSubmit = (e) => {
    e.preventDefault()
    search(1)
  }

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <SearchPanel title="Consultar Contratos" onSubmit={handleSubmit}>
        <DateRangeFields
          dataInicial={filters.dataInicial}
          dataFinal={filters.dataFinal}
          onChange={handleFilterChange}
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
              Contratos encontrados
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
                key={`${item.orgaoEntidade?.cnpj || item.cnpjOrgao}-${item.anoContrato || item.ano}-${item.sequencialContrato || item.sequencial}-${index}`}
                to={`/contratos/detalhes/${item.orgaoEntidade?.cnpj || item.cnpjOrgao}/${item.anoContrato || item.ano}/${item.sequencialContrato || item.sequencial}`}
              >
                <p>
                  <strong className="text-ink">Contrato nº: </strong>
                  {formatSequencial(item.numeroContratoEmpenho || item.numeroContrato)}/
                  {item.anoContrato || item.ano || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">Órgão/Entidade: </strong>
                  {item.orgaoEntidade?.razaoSocial || item.nomeOrgao || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">CNPJ Órgão/Entidade: </strong>
                  {formatCpfCnpj(item.orgaoEntidade?.cnpj || item.cnpjOrgao)}
                </p>
                <p>
                  <strong className="text-ink">Fornecedor: </strong>
                  {item.nomeRazaoSocialFornecedor || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">CNPJ/CPF Fornecedor: </strong>
                  {formatCpfCnpj(item.niFornecedor) || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">Vigência: </strong>
                  {toBrazilianDate(item.dataVigenciaInicio)} –{" "}
                  {toBrazilianDate(item.dataVigenciaFim)}
                </p>
                <p className="text-justify">
                  <strong className="text-ink">Objeto:</strong>{" "}
                  {item.objetoContrato || item.objeto || "N/A"}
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

export default Contract
