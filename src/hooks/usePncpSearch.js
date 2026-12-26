import { useState, useCallback, useEffect, useRef } from "react"

const EMPTY_RESULT = { items: [], totalPaginas: 1 }

export function usePncpSearch(fetcher, options = {}) {
  const {
    autoFetch = false,
    initialPage = 1,
    deps = [],
  } = options

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState("")
  const [pagina, setPagina] = useState(initialPage)
  const [totalPaginas, setTotalPaginas] = useState(1)

  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  // ignora respostas de buscas antigas
  const requestRef = useRef(0)

  const search = useCallback(async (page = 1, extraParams = {}) => {
    const id = ++requestRef.current
    setLoading(true)
    setErro("")

    try {
      const result = await fetcherRef.current({ pagina: page, ...extraParams })
      const safe = result || EMPTY_RESULT
      if (id !== requestRef.current) return safe

      setItems(safe.items)
      setTotalPaginas(safe.totalPaginas || 1)
      setPagina(page)
      return safe
    } catch (error) {
      if (id !== requestRef.current) return EMPTY_RESULT
      const message =
        error?.message?.includes("JSON") || error?.message?.includes("Unexpected")
          ? "Nenhum registro encontrado para o período especificado."
          : `Erro ao buscar dados: ${error?.message || "erro desconhecido"}`

      setErro(message)
      setItems([])
      setTotalPaginas(1)
      console.error("Erro na busca PNCP:", error)
      return EMPTY_RESULT
    } finally {
      if (id === requestRef.current) setLoading(false)
    }
  }, [])

  const goToPage = useCallback(
    (page) => {
      if (page < 1 || page > totalPaginas || page === pagina) return
      search(page)
    },
    [search, pagina, totalPaginas]
  )

  const reset = useCallback(() => {
    setItems([])
    setErro("")
    setPagina(1)
    setTotalPaginas(1)
  }, [])

  // Auto-fetch opcional quando deps mudam
  useEffect(() => {
    if (autoFetch && deps.every(Boolean)) {
      search(1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFetch, ...deps])

  return {
    items,
    loading,
    erro,
    pagina,
    totalPaginas,
    search,
    goToPage,
    setPagina: goToPage,
    reset,
    setErro,
  }
}
