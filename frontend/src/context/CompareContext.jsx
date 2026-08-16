import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";

const CompareContext = createContext(null);

export const useCompare = () => useContext(CompareContext);
export const MAX_COMPARE = 3;

export function CompareProvider({ children }) {
  const [ids, setIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem("verde_compare") || "[]"); } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem("verde_compare", JSON.stringify(ids));
  }, [ids]);

  const toggle = (id) => {
    setIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= MAX_COMPARE) {
        toast.error(`You can compare up to ${MAX_COMPARE} products at a time.`);
        return prev;
      }
      toast.success("Added to comparison");
      return [...prev, id];
    });
  };

  const remove = (id) => setIds((prev) => prev.filter((x) => x !== id));
  const clear = () => setIds([]);

  return (
    <CompareContext.Provider value={{ ids, toggle, remove, clear }}>
      {children}
    </CompareContext.Provider>
  );
}