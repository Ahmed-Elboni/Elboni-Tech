"use client";

import * as React from "react";

interface QuoteModalContextValue {
  open: (presetPackage?: string) => void;
  close: () => void;
  presetPackage: string | null;
  isOpen: boolean;
}

const QuoteModalContext = React.createContext<QuoteModalContextValue | null>(
  null
);

export function QuoteModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [presetPackage, setPresetPackage] = React.useState<string | null>(null);

  const open = React.useCallback((pkg?: string) => {
    setPresetPackage(pkg ?? null);
    setIsOpen(true);
  }, []);

  const close = React.useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = React.useMemo(
    () => ({ open, close, presetPackage, isOpen }),
    [open, close, presetPackage, isOpen]
  );

  return (
    <QuoteModalContext.Provider value={value}>
      {children}
    </QuoteModalContext.Provider>
  );
}

export function useQuoteModal() {
  const ctx = React.useContext(QuoteModalContext);
  if (!ctx)
    throw new Error("useQuoteModal must be used within QuoteModalProvider");
  return ctx;
}
