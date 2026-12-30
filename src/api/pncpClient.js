/**
 * Camada de infraestrutura — cliente HTTP para a API do PNCP.
 * Isola detalhes de rede e URL dos componentes de UI.
 *
 * Documentação de consulta:
 *   https://pncp.gov.br/api/consulta/v1
 *   /atas              → filtro por período de VIGÊNCIA (+ cnpj opcional)
 *   /atas/atualizacao  → filtro por data de atualização global (rápido, sem CNPJ)
 *   /contratos         → usa cnpjOrgao
 *
 * Documentação de detalhe (pncp-api):
 *   GET /v1/orgaos/{cnpj}/compras/{anoCompra}/{sequencialCompra}/atas/{sequencialAta}
 */

import { PNCP_BASE_URL, PAGE_SIZE } from "@/constants/modalidades"
import { toApiDate } from "@/utils/formatters"

async function request(path, params = {}) {
  const url = new URL(`${PNCP_BASE_URL}${path}`)

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.append(key, String(value))
    }
  })

  const response = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
  })

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status} - ${response.statusText}`)
  }

  const data = await response.json()
  return {
    items: data.data || [],
    totalPaginas: data.totalPaginas || 1,
    totalRegistros: data.totalRegistros,
    raw: data,
  }
}

/**
 * Contratações / publicações (editais e processos).
 * Endpoint: /contratacoes/publicacao
 */
export async function fetchContratacoes({
  dataInicial,
  dataFinal,
  codigoModalidadeContratacao,
  cnpj,
  pagina = 1,
  tamanhoPagina = PAGE_SIZE,
}) {
  return request("/contratacoes/publicacao", {
    dataInicial: toApiDate(dataInicial),
    dataFinal: toApiDate(dataFinal),
    codigoModalidadeContratacao,
    cnpj: cnpj ? String(cnpj).replace(/\D/g, "") : undefined,
    pagina,
    tamanhoPagina,
  })
}

/**
 * Atas de registro de preços.
 *
 * Dois modos (conforme tipo de requisição):
 *  1. Com CNPJ → GET /atas?cnpj=...&dataInicial&dataFinal
 *     Filtra por período de VIGÊNCIA do órgão informado (rápido).
 *  2. Sem CNPJ → GET /atas/atualizacao?dataInicial&dataFinal
 *     Filtra por data de atualização global (listagem por período sem estourar timeout).
 *
 * Importante: o parâmetro do órgão em /atas é `cnpj` (não `cnpjOrgao`).
 */
export async function fetchAtas({
  dataInicial,
  dataFinal,
  cnpj,
  pagina = 1,
  tamanhoPagina = PAGE_SIZE,
}) {
  const cnpjLimpo = cnpj ? String(cnpj).replace(/\D/g, "") : ""
  const ini = toApiDate(dataInicial)
  const fim = toApiDate(dataFinal)

  if (!ini || !fim) {
    throw new Error("Informe a data inicial e a data final para consultar atas.")
  }

  // Com CNPJ: busca por vigência no órgão (endpoint /atas)
  if (cnpjLimpo.length === 14) {
    return request("/atas", {
      dataInicial: ini,
      dataFinal: fim,
      cnpj: cnpjLimpo,
      pagina,
      tamanhoPagina,
    })
  }

  // Sem CNPJ: busca por atualização no período (evita 504 do /atas amplo)
  return request("/atas/atualizacao", {
    dataInicial: ini,
    dataFinal: fim,
    pagina,
    tamanhoPagina,
  })
}

/**
 * Contratos.
 * Endpoint: /contratos — parâmetro do órgão é cnpjOrgao.
 */
export async function fetchContratos({
  dataInicial,
  dataFinal,
  cnpj,
  pagina = 1,
  tamanhoPagina = PAGE_SIZE,
}) {
  return request("/contratos", {
    dataInicial: toApiDate(dataInicial),
    dataFinal: toApiDate(dataFinal),
    cnpjOrgao: cnpj ? String(cnpj).replace(/\D/g, "") : undefined,
    pagina,
    tamanhoPagina,
  })
}

/**
 * Detalhe de uma contratação específica (API de consulta).
 * Endpoint: /orgaos/{cnpj}/compras/{ano}/{sequencial}
 */
export async function fetchContratacaoDetalhe({ cnpj, ano, id }) {
  const path = `/orgaos/${cnpj}/compras/${ano}/${id}`
  const response = await fetch(`${PNCP_BASE_URL}${path}`, {
    headers: { Accept: "application/json" },
  })

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`)
  }

  return response.json()
}

/**
 * Detalhe de uma ata de registro de preço (API pncp-api).
 * GET /v1/orgaos/{cnpj}/compras/{anoCompra}/{sequencialCompra}/atas/{sequencialAta}
 */
export async function fetchAtaDetalhe({ cnpj, ano, process, numAta }) {
  const url = `https://pncp.gov.br/pncp-api/v1/orgaos/${cnpj}/compras/${ano}/${process}/atas/${numAta}`
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  })

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`)
  }

  return response.json()
}

/**
 * Detalhe de um contrato (API pncp-api).
 */
export async function fetchContratoDetalhe({ cnpj, ano, id }) {
  const url = `https://pncp.gov.br/pncp-api/v1/orgaos/${cnpj}/contratos/${ano}/${id}`
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
  })

  if (!response.ok) {
    throw new Error(`Erro na requisição: ${response.status}`)
  }

  const contrato = await response.json()

  try {
    const termos = []
    const tamanhoPagina = 100
    let pagina = 1

    while (true) {
      const termosUrl = `https://pncp.gov.br/pncp-api/v1/orgaos/${cnpj}/contratos/${ano}/${id}/termos?pagina=${pagina}&tamanhoPagina=${tamanhoPagina}`
      const termosResponse = await fetch(termosUrl, {
        headers: { Accept: "application/json" },
      })

      if (termosResponse.status === 204) break
      if (!termosResponse.ok) throw new Error(`Erro na requisição: ${termosResponse.status}`)

      const paginaTermos = await termosResponse.json()
      termos.push(...paginaTermos)

      if (paginaTermos.length < tamanhoPagina) break
      pagina += 1
    }

    const quantidadeAditivos = termos.filter((termo) =>
      termo.tipoTermoContratoNome
        ?.normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .includes("aditivo")
    ).length

    return { ...contrato, quantidadeAditivos }
  } catch {
    return { ...contrato, quantidadeAditivos: null }
  }
}
