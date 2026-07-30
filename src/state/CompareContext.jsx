import { createContext, useContext, useState, useCallback } from "react";

const MAX_COMPARE = 3;
const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [ids, setIds] = useState([]);

  const has = useCallback((id) => ids.includes(id), [ids]);

  const toggle = useCallback((id) => {
    setIds((current) => {
      if (current.includes(id)) return current.filter((x) => x !== id);
      if (current.length >= MAX_COMPARE) return current; // silently ignore, UI disables the control
      return [...current, id];
    });
  }, []);

  const remove = useCallback((id) => {
    setIds((current) => current.filter((x) => x !== id));
  }, []);

  const clear = useCallback(() => setIds([]), []);

  return (
    <CompareContext.Provider value={{ ids, has, toggle, remove, clear, max: MAX_COMPARE }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}
