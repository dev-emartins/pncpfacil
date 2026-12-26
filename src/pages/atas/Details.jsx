import { useParams, useNavigate } from "react-router-dom"
import { CircleArrowLeft, CircleCheck, XCircle, FileText } from "lucide-react"
import { fetchAtaDetalhe } from "@/api/pncpClient"
import { usePncpDetail } from "@/hooks/usePncpDetail"
import {
  formatCpfCnpj,
  formatSequencial,
  toBrazilianDate,
} from "@/utils/formatters"
import { ErrorMessage } from "@/components/common"
import { Button } from "@/components/ui"

function MinuteDetails() {
  const { cnpj, ano, process, numAta } = useParams()
  const navigate = useNavigate()

  // Rota: /atas/detalhes/:cnpj/:ano/:process/:numAta
  // process = sequencialCompra | numAta = sequencialAta | ano = anoCompra
  const { data: resultado, loading, erro } = usePncpDetail(fetchAtaDetalhe, {
    cnpj,
    ano,
    process,
    numAta,
  })

  const arquivoUrl = `https://pncp.gov.br/pncp-api/v1/orgaos/${cnpj}/compras/${ano}/${process}/atas/${numAta}/arquivos/1`

  return (
    <div className="w-full flex flex-col gap-6">
      <h1 className="w-full bg-card rounded-2xl border border-line/80 shadow-sm p-5 sm:p-6 text-xl sm:text-2xl font-bold text-ink tracking-tight">
        Detalhes da Ata de Registro de Preço
      </h1>

      {loading && (
        <div className="w-full p-4 rounded-2xl bg-info-50 border border-info-100 text-info-700 text-sm">
          Aguarde carregando<span className="animate-ping">...</span>
        </div>
      )}

      <ErrorMessage message={erro} />

      {resultado && (
        <>
          <h2 className="w-full bg-card rounded-2xl border border-line/80 shadow-sm px-5 py-4 text-base sm:text-lg font-semibold text-ink-secondary text-center">
            {resultado.orgaoEntidade?.razaoSocial ||
              resultado.nomeOrgao ||
              "N/A"}
            {resultado.unidadeOrgao?.ufSigla
              ? ` — ${resultado.unidadeOrgao.ufSigla}`
              : ""}
          </h2>

          <div className="w-full p-5 sm:p-6 bg-card rounded-2xl border border-line/80 shadow-sm">
            <div className="flex md:flex-row flex-col justify-between items-stretch gap-6 md:gap-8">
              {/* Coluna esquerda */}
              <div className="w-full md:w-1/2 flex flex-col gap-2.5 text-sm text-ink-muted">
                <p>
                  <strong className="text-ink">Ata nº: </strong>
                  {formatSequencial(
                    resultado.numeroAtaRegistroPreco || resultado.numeroAta,
                    4
                  )}
                  /{resultado.anoAta || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">Sequencial PNCP: </strong>
                  {resultado.sequencialAta ?? numAta}
                </p>
                <p>
                  <strong className="text-ink">CNPJ: </strong>
                  {formatCpfCnpj(
                    resultado.orgaoEntidade?.cnpj ||
                      resultado.cnpjOrgao ||
                      cnpj
                  )}
                </p>
                <p>
                  <strong className="text-ink">Unidade: </strong>
                  {resultado.unidadeOrgao?.nomeUnidade ||
                    resultado.nomeUnidadeOrgao ||
                    "N/A"}
                  {resultado.unidadeOrgao?.municipioNome
                    ? ` — ${resultado.unidadeOrgao.municipioNome}`
                    : ""}
                </p>
                <p className="text-justify">
                  <strong className="text-ink">Objeto: </strong>
                  {resultado.objetoCompra ||
                    resultado.objetoContratacao ||
                    resultado.objeto ||
                    "N/A"}
                </p>
                {resultado.informacaoComplementarCompra?.trim() && (
                  <p className="text-justify">
                    <strong className="text-ink">
                      Informação complementar:{" "}
                    </strong>
                    {resultado.informacaoComplementarCompra}
                  </p>
                )}
              </div>

              {/* Coluna direita */}
              <div className="w-full md:w-1/2 flex flex-col gap-2.5 text-sm text-ink-muted">
                <p>
                  <strong className="text-ink">Modalidade: </strong>
                  {resultado.modalidadeNome || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">Data de assinatura: </strong>
                  {toBrazilianDate(resultado.dataAssinatura)}
                </p>
                <p>
                  <strong className="text-ink">Vigência: </strong>
                  {toBrazilianDate(resultado.dataVigenciaInicio)} a{" "}
                  {toBrazilianDate(resultado.dataVigenciaFim)}
                </p>
                <p>
                  <strong className="text-ink">Publicação PNCP: </strong>
                  {toBrazilianDate(resultado.dataPublicacaoPncp)}
                </p>
                <p className="flex flex-wrap items-center gap-2">
                  <strong className="text-ink">Status: </strong>
                  {resultado.cancelado ? (
                    <span className="inline-flex items-center gap-1.5 text-danger-600 font-semibold">
                      <XCircle size={16} /> Cancelado
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-accent-600 font-semibold">
                      <CircleCheck size={16} /> Vigente
                    </span>
                  )}
                </p>
                {resultado.cancelado && resultado.dataCancelamento && (
                  <p>
                    <strong className="text-ink">
                      Data de cancelamento:{" "}
                    </strong>
                    {toBrazilianDate(resultado.dataCancelamento)}
                  </p>
                )}
                {resultado.possibilidadeAdesao != null && (
                  <p>
                    <strong className="text-ink">
                      Possibilidade de adesão:{" "}
                    </strong>
                    {resultado.possibilidadeAdesao ? "Sim" : "Não"}
                  </p>
                )}
                <p>
                  <strong className="text-ink">Usuário responsável: </strong>
                  {resultado.usuarioNome || resultado.usuario || "N/A"}
                </p>
                <p>
                  <strong className="text-ink">Controle PNCP: </strong>
                  <span className="font-mono text-xs">
                    {resultado.numeroControlePNCP ||
                      resultado.numeroControlePncp ||
                      "N/A"}
                  </span>
                </p>

                <div className="pt-4">
                  <Button as="a" href={arquivoUrl} target="_blank" rel="noopener noreferrer"><FileText size={18} /> Baixar Ata</Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="w-full flex justify-center md:justify-start items-center">
        <Button type="button" variant="secondary" onClick={() => navigate("/atas")}><CircleArrowLeft size={18} /> Voltar</Button>
      </div>
    </div>
  )
}

export default MinuteDetails
