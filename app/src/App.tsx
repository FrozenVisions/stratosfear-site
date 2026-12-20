import { useLayoutEffect, useState } from "react";
import { parseLocation, subscribeLocation, type Route } from "./lib/route.ts";
import { SpaceBackdrop } from "./space/SpaceBackdrop.tsx";
import { CargoProvider, CatalogProvider } from "./state.tsx";
import { Vault } from "./vault/Vault.tsx";

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseLocation(location.pathname, location.hash, "/", location.search));
  useLayoutEffect(() => {
    const sync = () => setRoute(parseLocation(location.pathname, location.hash, "/", location.search));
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
