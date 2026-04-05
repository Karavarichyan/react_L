// src/hooks/useFetch.js
import { useEffect, useState } from 'react'
import api from '../api/axiosInstance'

const useFetch = url => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await api.get(url, {
          signal: controller.signal,
        })
        // const res = await fetch(url, { signal: controller.signal });
        // const json = await res.json();
        // setData(json);
        setData(response.data)
      } catch (err) {
        // if (err.name === 'AbortError') return
        // setError(err.message)
        if (axios.isCancel(err)) return;
        setError(err.message);
      } finally {
        setLoading(false)
      }
    }

    fetchData()
    return () => controller.abort()
  }, [url])

  return { data, loading, error }
}

export default useFetch
