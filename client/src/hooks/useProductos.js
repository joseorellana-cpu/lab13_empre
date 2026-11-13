import { useCallback, useEffect, useState } from "react";
import { productoApi } from "../api/productoApi";

export function useProductos() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const reload = useCallback(async (signal) => {
    setLoading(true);
    setError(null);
    try {
      const res = await productoApi.list(signal);
      setData(Array.isArray(res.data) ? res.data : res.data.results ?? []);
    } catch (err) {
      if (err.name !== "CanceledError" && err.name !== "AbortError") {
        setError(err);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    reload(controller.signal);
    return () => controller.abort();
  }, [reload]);

  return { data, loading, error, reload, setData };
}
