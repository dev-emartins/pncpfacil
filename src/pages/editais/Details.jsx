import { Link, useParams, useNavigate } from "react-router-dom"
import { CircleArrowLeft, FileText, Globe } from "lucide-react"
import { fetchContratacaoDetalhe } from "@/api/pncpClient"
import { usePncpDetail } from "@/hooks/usePncpDetail"
import {
  formatCpfCnpj,
  formatSequencial,
  formatCurrency,
  toBrazilianDate,
  formatDateTime,
  formatDateTimePlusOneMinute,
} from "@/utils/formatters"
import { ErrorMessage } from "@/components/common"
import { Button } from "@/components/ui"

function NoticesDetails() {
  const { cnpj, ano, id } = useParams()
  const navigate = useNavigate()

  const { data: resultado, loading, erro } = usePncpDetail(
    fetchContratacaoDetalhe,
    { cnpj, ano, id }
  )

  return (
    <div className="w-full flex flex-col gap-6">
      <h1 className="w-full bg-card rounded-2xl border border-line/80 shadow-sm p-5 sm:p-6 text-xl sm:text-2xl font-bold text-ink tracking-tight">
        Detalhes do Edital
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
            {resultado.orgaoEntidade?.razaoSocial || "N/A"} -{" "}
            {resultado.unidadeOrgao?.ufSigla || "N/A"}
          </h2>
          <div className="w-full p-5 sm:p-6 bg-card rounded-2xl border border-line/80 shadow-sm">
            <div className="flex md:flex-row flex-col justify-between items-stretch md:gap-8">
              <div className="w-full md:w-1/2 font-base flex flex-col gap-2.5">
                <p>
                  <strong>
                    {resultado.tipoInstrumentoConvocatorioNome || "N/A"} nº:{" "}
                  </strong>
                  {formatSequencial(resultado.numeroCompra)}/{resultado.anoCompra || "N/A"}
                </p>
                <p>
                  <strong>Processo nº </strong>
                  {formatSequencial(resultado.processo)}/{resultado.anoCompra || "N/A"}
                </p>
                <p>
                  <strong>Modalidade: </strong>
                  {resultado.modalidadeNome || "N/A"}
                </p>
                <p>
                  <strong>CNPJ nº: </strong>
                  {formatCpfCnpj(resultado.orgaoEntidade?.cnpj)}
                </p>
                <p className="text-justify">
                  <strong>Objeto:</strong> {resultado.objetoCompra || "N/A"}
                </p>
              </div>

              <div className="w-full md:w-1/2 font-base flex flex-col gap-2.5">
                <p>
                  <strong className="font-bold">Valor Estimado:</strong>{" "}
                  {formatCurrency(resultado.valorTotalEstimado) || "Sigiloso"}
                </p>
                <p>
                  <strong>Sigilo da Disputa: </strong>
                  {resultado.orcamentoSigilosoDescricao || "N/A"}
                </p>
                <p>
                  <strong className="font-bold">Data da Publicação: </strong>
                  {toBrazilianDate(resultado.dataPublicacaoPncp)}
                </p>
                <p>
                  <strong className="font-bold">
                    Data do Encerramento das Propostas:{" "}
                  </strong>
                  {formatDateTime(resultado.dataEncerramentoProposta)}
                </p>
                <p>
                  <strong className="font-bold">Data do Certame: </strong>
                  {formatDateTimePlusOneMinute(resultado.dataEncerramentoProposta)}
                </p>
                <div className="pt-3">
                  {resultado.linkSistemaOrigem && (
                    <Link
                      to={resultado.linkSistemaOrigem}
                      target="_blank"
                      className="inline-flex items-center gap-2 text-info-600 hover:underline"
                    >
                      <Globe size={18} /> Abrir Licitação
                    </Link>
                  )}
                </div>

                <div className="py-3">
                  <Button as="a"
                    
                    href={`https://pncp.gov.br/pncp-api/v1/orgaos/${cnpj}/compras/${ano}/${id}/arquivos/1`}
                    target="_blank"
                    rel="noopener noreferrer"
                  ><FileText size={18} /> Baixar Edital</Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="w-full flex justify-center md:justify-start items-center">
        <Button type="button" variant="secondary" onClick={() => navigate("/editais")}><CircleArrowLeft size={18} /> Voltar</Button>
      </div>
    </div>
  )
}

export default NoticesDetails
