import { useEffect, useState } from "react";
import { parseHash, type Route } from "./lib/route.ts";
import { SpaceBackdrop } from "./space/SpaceBackdrop.tsx";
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
  const route = useRoute();
  return (
    <CatalogProvider>
      <CargoProvider>
        <SpaceBackdrop />
        <Vault route={route} />
      </CargoProvider>
    </CatalogProvider>
  );
}
