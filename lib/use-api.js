"use client";
import { useCallback, useEffect, useState } from "react";
import { api } from "./api";

// Load data and keep track of loading and error states
export function useApi(path, { auth = true } = {}) {
  const [state, setState] = useState({ data: null, error: "", loading: true });
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    let active = true;
    setState((old) => ({ ...old, loading: true, error: "" }));
    api(path, { auth })
      .then((data) => active && setState({ data, error: "", loading: false }))
      .catch((e) => active && setState({ data: null, error: e.message, loading: false }));
    return () => {
      active = false; // ignore old answers
    };
  }, [path, auth, version]);

  return { ...state, reload };
}
