import { useEffect, useState, useCallback } from "react"
import { File, FileTypeCorner, Gavel, ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import {
  Pagination,
  SkeletonLoader,
  ErrorMessage,
  EmptyMessage,
  ResultCard,
} from "@/components/common"
import { fetchContratacoes } from "@/api/pncpClient"
import { usePncpSearch } from "@/hooks/usePncpSearch"
import {
  formatCpfCnpj,
  formatSequencial,
  toBrazilianDate,
  getDefaultDateRange,
  apiDateToInput,
} from "@/utils/formatters"
import { MODALIDADE_PREGAO_ELETRONICO } from "@/constants/modalidades"

function Home() {
  const [dataInicial, setDataInicial] = useState("")
  const [dataFinal, setDataFinal] = useState("")

  const fetcher = useCallback(
    ({ pagina }) =>
      fetchContratacoes({
        dataInicial,
        dataFinal,
        codigoModalidadeContratacao: MODALIDADE_PREGAO_ELETRONICO,
        pagina,
      }),
    [dataInicial, dataFinal]
  )

  const { items, loading, erro, pagina, totalPaginas, search, goToPage, setErro } =
    usePncpSearch(fetcher)

  const [dias, setDias] = useState(15)

  const selectPeriod = useCallback((d) => {
    const { dataInicial: ini, dataFinal: fim } = getDefaultDateRange(d)
    setDias(d)
    setDataInicial(apiDateToInput(ini))
    setDataFinal(apiDateToInput(fim))
  }, [])

  useEffect(() => selectPeriod(15), [selectPeriod])

  useEffect(() => {
    if (dataInicial && dataFinal) {
      if (new Date(dataInicial) > new Date(dataFinal)) {
        setErro("A data inicial deve ser anterior à data final")
        return
      }
      search(1)
    }
  }, [dataInicial, dataFinal]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="w-full flex flex-col items-center gap-6">
      <section className="w-full rounded-3xl bg-primary-900 text-white overflow-hidden">
        <div className="p-6 sm:p-10">
          <h1 className="text-3xl sm:text-5xl text-center font-extrabold leading-tight">
            Compras públicas, sem complicação
          </h1>
          <p className="mt-3 text-primary-300 text-center">
            Consulte editais, atas e contratos publicados no Portal Nacional de Contratações Públicas.
          </p>
        </div>
        <div className="grid sm:grid-cols-3 gap-px bg-primary-800 border-t-4 border-signal">
          {[
            [Gavel, "Editais", "Licitações por período, órgão e modalidade", "/editais"],
            [FileTypeCorner, "Atas de Registro de Preços", "Preços registrados e vigência", "/atas"],
            [File, "Contratos", "Contratos firmados pelos órgãos", "/contratos"],
          ].map(([Icon, title, text, to]) => (
            <Link key={to} to={to} className="group bg-primary-900 hover:bg-primary-800 p-6 flex flex-col gap-2 transition-colors">
              <Icon className="size-6 text-signal" />
              <span className="font-display text-lg font-semibold flex items-center justify-between gap-2">
                {title}
                <ArrowRight className="size-5 shrink-0 group-hover:translate-x-1 transition-transform" />
              </span>
              <span className="text-sm text-primary-300">{text}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="w-full flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">
          Pregões eletrônicos publicados
          {dataInicial && dataFinal && (
            <span className="block font-sans text-sm font-normal text-ink-soft">
              de {toBrazilianDate(dataInicial)} a {toBrazilianDate(dataFinal)}
            </span>
          )}
        </h2>
        <div role="group" aria-label="Período" className="flex gap-1 p-1 bg-card border border-line rounded-full">
          {[7, 15, 30].map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={dias === d}
              onClick={() => selectPeriod(d)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold cursor-pointer ${dias === d ? "bg-primary text-white" : "text-ink-soft hover:bg-primary-100"}`}
            >
              {d} dias
            </button>
          ))}
        </div>
      </div>

      <ErrorMessage message={erro} />

      {loading && <SkeletonLoader />}

      {!loading && items.length > 0 && (
        <div className="w-full flex flex-col gap-5">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item, index) => (
              <ResultCard
                key={`${item.orgaoEntidade?.cnpj}-${item.anoCompra}-${item.sequencialCompra}-${index}`}
                to={`/detalhes/${item.orgaoEntidade?.cnpj}/${item.anoCompra}/${item.sequencialCompra}`}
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

      {!loading && items.length === 0 && !erro && dataInicial && dataFinal && (
        <EmptyMessage
          message={`Nenhuma licitação encontrada para o período de ${toBrazilianDate(dataInicial)} a ${toBrazilianDate(dataFinal)}`}
        />
      )}
    </div>
  )
}

export default Home
