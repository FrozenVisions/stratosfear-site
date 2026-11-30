import { useLayoutEffect, useState } from "react";
import { parseHash, subscribeLocation, type Route } from "./lib/route.ts";
import { SpaceBackdrop } from "./space/SpaceBackdrop.tsx";
import { CargoProvider, CatalogProvider } from "./state.tsx";
import { Vault } from "./vault/Vault.tsx";

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(location.hash));
  useLayoutEffect(() => {
    const sync = () => setRoute(parseHash(location.hash));
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    const unsubscribe = subscribeLocation(sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
      unsubscribe();
    };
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
