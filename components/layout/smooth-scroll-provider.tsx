"use client";

import { createContext, useContext } from "react";
import type Lenis from "lenis";
import { useLenis } from "@/hooks/use-lenis";

type LenisRefValue = React.RefObject<Lenis | null>;

const LenisContext = createContext<LenisRefValue | null>(null);

/**
 * Provides the app's single Lenis instance (as a ref) to the whole tree.
 * Wrap the root layout's children in this once — nested providers are not
 * supported and not needed.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useLenis();
  return <LenisContext.Provider value={lenisRef}>{children}</LenisContext.Provider>;
}

/**
 * Access the Lenis instance ref from any client component beneath
 * SmoothScrollProvider — e.g. to call `lenisRef.current?.scrollTo(el)`
 * from a nav link's click handler.
 */
export function useLenisRef(): LenisRefValue {
  const ctx = useContext(LenisContext);
  if (!ctx) {
    throw new Error("useLenisRef must be used within <SmoothScrollProvider>");
  }
  return ctx;
}
