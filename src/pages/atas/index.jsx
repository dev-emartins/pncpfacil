import { useState, useCallback, useEffect } from "react"
import {
  Pagination,
  SkeletonLoader,
  ErrorMessage,
  EmptyMessage,
  DateRangeFields,
  CnpjField,
  ResultCard,
  SearchPanel,
} from "@/components/common"
import { fetchAtas } from "@/api/pncpClient"
import { usePncpSearch } from "@/hooks/usePncpSearch"
import {
  formatCpfCnpj,
  formatSequencial,
  toBrazilianDate,
  parsePncpAtaIds,
  getDefaultDateRange,
  apiDateToInput,
} from "@/utils/formatters"

function Minutes() {
  const [filters, setFilters] = useState({
    dataInicial: "",
    dataFinal: "",
    cnpj: "",
  })

  // Pré-seleciona os últimos 15 dias (útil no modo /atas/atualizacao)
  useEffect(() => {
    const { dataInicial, dataFinal } = getDefaultDateRange(15)
    setFilters((prev) => ({
      ...prev,
      dataInicial: apiDateToInput(dataInicial),
      dataFinal: apiDateToInput(dataFinal),
    }))
  }, [])

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const fetcher = useCallback(
    ({ pagina }) =>
      fetchAtas({
        dataInicial: filters.dataInicial,
        dataFinal: filters.dataFinal,
        cnpj: filters.cnpj,
        pagina,
      }),
    [filters]
  )

  const { items, loading, erro, pagina, totalPaginas, search, goToPage } =
    usePncpSearch(fetcher)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!filters.dataInicial || !filters.dataFinal) return
    if (
      filters.dataInicial &&
      filters.dataFinal &&
      new Date(filters.dataInicial) > new Date(filters.dataFinal)
    ) {
      return
    }
    search(1)
  }

  /** Monta a rota de detalhes a partir dos números de controle do PNCP. */
  function buildAtaPath(item) {
    const ids = parsePncpAtaIds(item)
    if (!ids) return null
    return `/atas/detalhes/${ids.cnpj}/${ids.anoCompra}/${ids.sequencialCompra}/${ids.sequencialAta}`
  }

  const hasCnpj = String(filters.cnpj || "").replace(/\D/g, "").length === 14
  const modeHint = hasCnpj
    ? "Busca por vigência da ata no órgão informado (CNPJ)."
    : "Sem CNPJ: busca atas incluídas ou atualizadas no período (atualização global)."

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <SearchPanel title="Consultar Atas" onSubmit={handleSubmit}>
        <DateRangeFields
          dataInicial={filters.dataInicial}
          dataFinal={filters.dataFinal}
          onChange={handleFilterChange}
        />
        <CnpjField
          value={filters.cnpj}
          onChange={(v) => handleFilterChange("cnpj", v)}
          label="CNPJ do Órgão (opcional)"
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
              Atas encontradas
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
            {items.map((item, index) => {
              const to = buildAtaPath(item)
              return (
                <ResultCard
                  key={item.numeroControlePNCPAta || index}
                  to={to}
                >
                  <p>
                    <strong className="text-ink">Ata nº: </strong>
                    {formatSequencial(
                      item.numeroAtaRegistroPreco || item.numeroAta,
                      4
                    )}
                    /{item.anoAta || item.ano || "N/A"}
                  </p>
                  <p>
                    <strong className="text-ink">Órgão: </strong>
                    {item.nomeOrgao || item.orgaoEntidade?.razaoSocial || "N/A"}
                  </p>
                  <p>
                    <strong className="text-ink">CNPJ: </strong>
                    {formatCpfCnpj(item.cnpjOrgao || item.orgaoEntidade?.cnpj)}
                  </p>
                  <p>
                    <strong className="text-ink">Data de assinatura: </strong>
                    {toBrazilianDate(
                      item.dataAssinatura || item.dataAssinaturaAta
                    )}
                  </p>
                  <p>
                    <strong className="text-ink">Vigência: </strong>
                    {toBrazilianDate(
                      item.vigenciaInicio || item.dataVigenciaInicio
                    )}{" "}
                    a{" "}
                    {toBrazilianDate(item.vigenciaFim || item.dataVigenciaFim)}
                  </p>
                  <p className="text-justify">
                    <strong className="text-ink">Objeto:</strong>{" "}
                    {item.objetoContratacao || item.objeto || "N/A"}
                  </p>
                </ResultCard>
              )
            })}
          </ul>

          <Pagination
            pagina={pagina}
            totalPaginas={totalPaginas}
            loading={loading}
            onPageChange={goToPage}
          />
        </div>
      )}

      {!loading &&
        items.length === 0 &&
        !erro &&
        filters.dataInicial &&
        filters.dataFinal && (
          <EmptyMessage message="Nenhuma ata encontrada para os filtros informados. Com CNPJ, o período filtra a vigência da ata; sem CNPJ, filtra a data de atualização no PNCP." />
        )}
    </div>
  )
}

export default Minutes
