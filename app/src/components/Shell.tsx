import { useEffect, useState, type ReactNode } from "react";
import { toggleAmbient } from "../lib/audio.ts";
import { useCargo } from "../state.tsx";
import { Atmosphere } from "./Atmosphere.tsx";

const logo = `${import.meta.env.BASE_URL}img/logo.webp`;

export function Shell({
  children,
  page,
}: {
  children: ReactNode;
  page: "home" | "browse" | "record" | "swipe" | "cargo";
}) {
  const { ids } = useCargo();
  const [sound, setSound] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.getElementById("content")?.focus({ preventScroll: true });
  }, [page]);

  if (page === "swipe") {
    return (
      <div className="shop">
        <Atmosphere />
        {children}
      </div>
    );
  }

  return (
    <div className="shop shop-in">
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Atmosphere />
      <header className="topbar">
        <a className="brand" href="#/">
          <img src={logo} alt="" width={512} height={512} />
          <span className="brand-name">
            <strong>Stratosfear</strong>
            <span>Records</span>
          </span>
        </a>
        <nav className="nav" aria-label="Shop">
          <a href="#/browse" aria-current={page === "browse" ? "page" : undefined}>
            Shelves
          </a>
          <a href="#/swipe">Swipe</a>
          <a className="cargo-link" href="#/cargo" aria-current={page === "cargo" ? "page" : undefined}>
            Cargo <span className="count">{ids.length}</span>
          </a>
        </nav>
        <button
          type="button"
          className="text-btn"
          aria-pressed={sound}
          onClick={() => setSound(toggleAmbient())}
        >
          {sound ? "Sound on" : "Sound"}
        </button>
      </header>
      <main id="content" tabIndex={-1}>
        <div className="wrap">{children}</div>
      </main>
      <footer className="footer">
        <div className="wrap">
          <p>Stratosfear Records · Chris Faulkes · Mansfield, UK</p>
          <p>Preview only. Example stock, not for sale. Checkout is not open.</p>
        </div>
      </footer>
    </div>
  );
}
