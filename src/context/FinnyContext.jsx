import { createContext, useContext, useMemo, useState } from "react";

const FinnyContext = createContext({ open: false, setOpen: () => {} });

export function FinnyProvider({ children }) {
  const [open, setOpen] = useState(false);
  const value = useMemo(() => ({ open, setOpen }), [open]);
  return <FinnyContext.Provider value={value}>{children}</FinnyContext.Provider>;
}

export function useFinny() {
  return useContext(FinnyContext);
}
