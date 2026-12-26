import { useState, useEffect, useRef } from "react"

export function usePncpDetail(fetcher, params) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [erro, setErro] = useState("")

  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  const paramsKey = params ? Object.values(params).join("|") : ""

  useEffect(() => {
    let cancelled = false

    async function load() {
      if (!params || Object.values(params).some((v) => v == null || v === "")) {
        setLoading(false)
        return
      }

      setLoading(true)
      setErro("")

      try {
        const result = await fetcherRef.current(params)
        if (!cancelled) setData(result)
      } catch (error) {
        if (!cancelled) {
          setErro(error?.message || "Erro ao carregar detalhes")
          setData(null)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [paramsKey]) // eslint-disable-line react-hooks/exhaustive-deps

  return { data, loading, erro }
}
