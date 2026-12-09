import { createContext, useCallback, useContext, useEffect, useState } from "react";

const SplashContext = createContext(null);

const VISITED_KEY = "nexus_unit_visited";
const SPLASH_DURATION_MS = 2000;

export function SplashProvider({ children }) {
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem(VISITED_KEY);
    if (!hasVisited) {
      setShowSplash(true);
      sessionStorage.setItem(VISITED_KEY, "true");
    }
  }, []);

  useEffect(() => {
    if (!showSplash) return undefined;
    const timer = setTimeout(() => setShowSplash(false), SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, [showSplash]);

  const triggerSplash = useCallback(() => {
    setShowSplash(true);
  }, []);

  return (
    <SplashContext.Provider value={{ showSplash, triggerSplash }}>
      {children}
    </SplashContext.Provider>
  );
}

export function useSplash() {
  const ctx = useContext(SplashContext);
  if (!ctx) throw new Error("useSplash must be used inside <SplashProvider>");
  return ctx;
}