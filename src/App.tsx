import { useEffect, useMemo, useState } from "react";
import { Shell } from "./components/Shell.tsx";
import { Cutscene } from "./cutscene/Cutscene.tsx";
import { detectQuality, prefersReducedMotion, skipIntro, type Quality } from "./lib/quality.ts";
import { parseHash, type Route } from "./lib/route.ts";
import { BrowsePage } from "./pages/BrowsePage.tsx";
import { CargoPage } from "./pages/CargoPage.tsx";
import { DetailPage } from "./pages/DetailPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { SwipePage } from "./pages/SwipePage.tsx";
import { CargoProvider, CatalogProvider } from "./state.tsx";

function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

function titleFor(route: Route): string {
  if (route.name === "browse") return "The shelves — Stratosfear Records";
  if (route.name === "record") return "Record — Stratosfear Records";
  if (route.name === "swipe") return "Swipe for records — Stratosfear Records";
  if (route.name === "cargo") return "Cargo hold — Stratosfear Records";
  return "Stratosfear Records — preview";
}

function Shop({ route }: { route: Route }) {
  useEffect(() => {
    document.title = titleFor(route);
  }, [route]);

  let page: "home" | "browse" | "record" | "swipe" | "cargo" = "home";
  let body = <HomePage />;
  if (route.name === "browse") {
    page = "browse";
    body = <BrowsePage route={route} />;
  } else if (route.name === "record") {
    page = "record";
    body = <DetailPage id={route.id} />;
  } else if (route.name === "swipe") {
    page = "swipe";
    body = <SwipePage />;
  } else if (route.name === "cargo") {
    page = "cargo";
    body = <CargoPage />;
  }

  return <Shell page={page}>{body}</Shell>;
}

export function App() {
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const bypass = useMemo(() => skipIntro(), []);
  const quality = useMemo(() => detectQuality(), []);
  const [entered, setEntered] = useState(bypass);
  const route = useRoute();

  const mode: "flight" | "still" | "flat" = reduced ? "still" : quality === "none" ? "flat" : "flight";
  const flightQuality: Exclude<Quality, "none"> = quality === "none" ? "low" : quality;

  return (
    <CatalogProvider>
      <CargoProvider>
        {entered ? <Shop route={route} /> : <Cutscene mode={mode} quality={flightQuality} onDone={() => setEntered(true)} />}
      </CargoProvider>
    </CatalogProvider>
  );
}
