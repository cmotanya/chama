import { createContext, useContext, useState, type ReactNode } from "react";

interface BalanceVisibilityValue {
  hidden: boolean;
  toggle: () => void;
}

const BalanceVisibilityContext = createContext<BalanceVisibilityValue | null>(
  null,
);

export function BalanceVisibilityProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [hidden, setHidden] = useState(false);

  return (
    <BalanceVisibilityContext.Provider
      value={{ hidden, toggle: () => setHidden((current) => !current) }}
    >
      {children}
    </BalanceVisibilityContext.Provider>
  );
}

export function useBalanceVisibility() {
  const value = useContext(BalanceVisibilityContext);
  if (!value) {
    throw new Error(
      "useBalanceVisibility must be used inside BalanceVisibilityProvider",
    );
  }
  return value;
}
