import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.tsx";
import "./styles.css";

const bootParams = new URLSearchParams(location.search);
if (bootParams.get("view") !== "store" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  void import("./cutscene/scene.ts");
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing root");
createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
document.documentElement.classList.add("boot-done");
