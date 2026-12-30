import { useParams, useNavigate } from "react-router-dom"
import { CircleArrowLeft, CircleCheck, XCircle, FileText } from "lucide-react"
import { fetchContratoDetalhe } from "@/api/pncpClient"
import { usePncpDetail } from "@/hooks/usePncpDetail"
import {
  formatCpfCnpj,
  formatSequencial,
  formatCurrency,
  toBrazilianDate,
} from "@/utils/formatters"
import { ErrorMessage } from "@/components/common"
import { Button } from "@/components/ui"

function ContractDetails() {
  const { cnpj, ano, id } = useParams()
  const navigate = useNavigate()

  const { data: resultado, loading, erro } = usePncpDetail(fetchContratoDetalhe, {
    cnpj,
    ano,
    id,
  })

  const vencido = resultado?.dataVigenciaFim
    ? new Date(resultado.dataVigenciaFim) < new Date()
    : false

  return (
    <div className="w-full flex flex-col gap-6">
      <h1 className="w-full bg-card rounded-2xl border border-line/80 shadow-sm p-5 sm:p-6 text-xl sm:text-2xl font-bold text-ink tracking-tight">
        Detalhes do Contrato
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
            {resultado.nomeOrgao || resultado.orgaoEntidade?.razaoSocial || "N/A"}
          </h2>
          <div className="w-full p-5 sm:p-6 bg-card rounded-2xl border border-line/80 shadow-sm">
            <div className="flex md:flex-row flex-col justify-between items-stretch md:gap-8">
              <div className="w-full md:w-1/2 font-base flex flex-col gap-2.5">
                <p>
                  <strong>Contrato nº: </strong>
                  {formatSequencial(resultado.numeroContratoEmpenho || resultado.numeroContrato)}/
                  {resultado.anoContrato || ano || "N/A"}
                </p>
                <p>
                  <strong>CNPJ Órgão: </strong>
                  {formatCpfCnpj(resultado.cnpjOrgao || resultado.orgaoEntidade?.cnpj || cnpj)}
                </p>
                <p>
                  <strong>Fornecedor: </strong>
                  {resultado.nomeRazaoSocialFornecedor || resultado.niFornecedor || "N/A"}
                </p>
                <p>
                  <strong>CNPJ/CPF Fornecedor: </strong>
                  {formatCpfCnpj(resultado.niFornecedor)}
                </p>
                <p className="text-justify">
                  <strong>Objeto:</strong> {resultado.objetoContrato || resultado.objeto || "N/A"}
                </p>
              </div>

              <div className="w-full md:w-1/2 font-base flex flex-col gap-2.5">
                <p>
                  <strong className="font-bold">Valor Global:</strong>{" "}
                  {formatCurrency(resultado.valorGlobal || resultado.valorInicial)}
                </p>
                <p>
                  <strong className="font-bold">Vigência:</strong>{" "}
                  {toBrazilianDate(resultado.dataVigenciaInicio)} a{" "}
                  {toBrazilianDate(resultado.dataVigenciaFim)}
                </p>
                <p className="flex gap-2">
                  <strong className="font-bold">Status: </strong>
                  {vencido ? (
                    <span className="flex gap-2 text-danger-600 font-bold">
                      <XCircle size={18} /> Encerrado
                    </span>
                  ) : (
                    <span className="flex gap-2 text-accent-600 font-bold">
                      <CircleCheck size={18} /> Vigente
                    </span>
                  )}
                </p>
                <p>
                  <strong className="font-bold">Controle do PNCP: </strong>
                  {resultado.numeroControlePNCP || resultado.numeroControlePncp || "N/A"}
                </p>
                <p>
                  <strong className="font-bold">Aditivado: </strong>
                  {resultado.quantidadeAditivos == null
                    ? "Não informado"
                    : resultado.quantidadeAditivos > 0
                      ? "Sim"
                      : "Não"}
                </p>
                {
                  resultado.quantidadeAditivos > 0 && (
                    <p>
                      <strong className="font-bold">Quantidade de Aditivos: </strong>
                      {resultado.quantidadeAditivos}
                    </p>
                  )
                }                
                <div className="py-5">
                  <Button as="a"
                    
                    href={`https://pncp.gov.br/pncp-api/v1/orgaos/${cnpj}/contratos/${ano}/${id}/arquivos/1`}
                    target="_blank"
                    rel="noopener noreferrer"
                  ><FileText size={18} /> Baixar Contrato</Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="w-full flex justify-center md:justify-start items-center">
        <Button type="button" variant="secondary" onClick={() => navigate("/contratos")}><CircleArrowLeft size={18} /> Voltar</Button>
      </div>
    </div>
  )
}

export default ContractDetails
