import { useEffect, useMemo, useState } from "react";
import { Cutscene } from "./cutscene/Cutscene.tsx";
import { detectQuality, prefersReducedMotion, skipIntro, type Quality } from "./lib/quality.ts";
import { parseHash, type Route } from "./lib/route.ts";
import { CargoProvider, CatalogProvider } from "./state.tsx";
import { Vault } from "./vault/Vault.tsx";

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export function App() {
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const bypass = useMemo(() => skipIntro(), []);
  const quality = useMemo(() => (bypass ? "low" : detectQuality()), [bypass]);
  const [entered, setEntered] = useState(bypass);
  const route = useRoute();
  const mode: "flight" | "still" | "flat" = reduced ? "still" : quality === "none" ? "flat" : "flight";
  const flightQuality: Exclude<Quality, "none"> = quality === "none" ? "low" : quality;

  return (
    <CatalogProvider>
      <CargoProvider>
        {entered ? <Vault route={route} /> : <Cutscene mode={mode} quality={flightQuality} onDone={() => setEntered(true)} />}
      </CargoProvider>
    </CatalogProvider>
  );
}
