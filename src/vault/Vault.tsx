import { useEffect, useMemo, useState } from "react";
import { filterProducts, formatPrice, GENRES, genreLabel, PRICE_BANDS } from "../../shared/types.ts";
import { coverUrl } from "../lib/cover.ts";
import { toggleAmbient } from "../lib/audio.ts";
import { navigate, type Route } from "../lib/route.ts";
import { useCargo, useCatalog } from "../state.tsx";
import { SwipePage } from "../pages/SwipePage.tsx";

const logo = `${import.meta.env.BASE_URL}img/logo.webp`;

const SLOTS: { x: string; y: string; size: string; delay: string }[] = [
  { x: "16%", y: "20%", size: "158px", delay: "0.1s" },
  { x: "34%", y: "62%", size: "132px", delay: "1.1s" },
  { x: "78%", y: "18%", size: "170px", delay: "0.4s" },
  { x: "62%", y: "74%", size: "124px", delay: "1.6s" },
  { x: "50%", y: "36%", size: "176px", delay: "0.2s" },
  { x: "22%", y: "84%", size: "118px", delay: "2s" },
  { x: "86%", y: "48%", size: "140px", delay: "0.8s" },
  { x: "70%", y: "46%", size: "128px", delay: "1.4s" },
  { x: "40%", y: "16%", size: "112px", delay: "0.6s" },
  { x: "90%", y: "78%", size: "136px", delay: "1.8s" },
  { x: "12%", y: "48%", size: "122px", delay: "1.2s" },
  { x: "58%", y: "88%", size: "108px", delay: "2.2s" },
  { x: "28%", y: "34%", size: "146px", delay: "0.3s" },
  { x: "74%", y: "62%", size: "118px", delay: "1.7s" },
  { x: "46%", y: "78%", size: "154px", delay: "0.9s" },
  { x: "84%", y: "30%", size: "110px", delay: "1.5s" },
  { x: "54%", y: "54%", size: "120px", delay: "2.4s" },
];

function skyQuery(): { genre: string; band: string; q: string } {
  const query = location.hash.split("?")[1] || "";
  const params = new URLSearchParams(query);
  return {
    genre: params.get("genre") || "all",
    band: params.get("band") || "any",
    q: params.get("q") || "",
  };
}

function skyLabel(genre: string, band: string, list: boolean): string {
  const place = list ? "the record vault" : "the sky";
  if (genre === "all" && band === "any") return list ? "The shelves of the vault" : "Drifting the whole sky";
  const genreBit = genre === "all" ? "every constellation" : `the ${genreLabel(genre)} constellation`;
  const priceBit = band === "any" ? "" : ` · ${PRICE_BANDS.find((item) => item.id === band)?.label ?? ""}`;
  return `Entering ${genreBit}${priceBit} · ${place}`;
}

export function Vault({ route }: { route: Route }) {
  const { products } = useCatalog();
  const cargo = useCargo();
  const [arrived, setArrived] = useState(false);
  const [sound, setSound] = useState(false);
  const [notice, setNotice] = useState(false);
  const sky = skyQuery();
  const list = route.name === "browse";
  const recordId = route.name === "record" ? route.id : null;
  const cargoOpen = route.name === "cargo";
  const swipe = route.name === "swipe";
  const record = products.find((item) => item.id === recordId) ?? null;

  const shown = useMemo(
    () => filterProducts(products, { genre: sky.genre, band: sky.band, q: sky.q }),
    [products, sky.genre, sky.band, sky.q],
  );

  useEffect(() => {
    const id = window.setTimeout(() => setArrived(true), 40);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    document.title =
      route.name === "swipe"
        ? "Swipe for records — Stratosfear Records"
        : route.name === "cargo"
          ? "Cargo hold — Stratosfear Records"
          : list
            ? "The vault — Stratosfear Records"
            : "Stratosfear Records — preview";
  }, [route.name, list]);

  function retune(next: Partial<{ genre: string; band: string; q: string }>) {
    const genre = next.genre ?? sky.genre;
    const band = next.band ?? sky.band;
    const q = next.q ?? sky.q;
    const params = new URLSearchParams();
    if (genre !== "all") params.set("genre", genre);
    if (band !== "any") params.set("band", band);
    if (q) params.set("q", q);
    const qs = params.toString();
    navigate(`${list ? "/browse" : "/"}${qs ? `?${qs}` : ""}`);
  }

  return (
    <div className={`${arrived ? "vault is-here" : "vault is-arriving"}${list ? " is-list" : ""}`}>
      <Starfield />
      <div className="nebula" aria-hidden="true" />
      <button
        type="button"
        className={sound ? "hud-btn sound-btn is-on" : "hud-btn sound-btn"}
        aria-pressed={sound}
        onClick={() => setSound(toggleAmbient())}
      >
        <span className="waves" aria-hidden="true">
          ♪
        </span>
        {sound ? "Ambient on" : "Ambient off"}
      </button>
      <button type="button" className="hud-btn cargo-btn" onClick={() => navigate("/cargo")}>
        Cargo hold <span className="count">{cargo.ids.length}</span>
      </button>

      {swipe ? (
        <SwipePage />
      ) : (
        <main id="content" tabIndex={-1}>
          <header className="topbar">
            <img className="logo-mark" src={logo} alt="Stratosfear Records" width={512} height={512} />
            <p className="badge">Example stock — prototype</p>
          </header>
          <h1 className="sr-only">Stratosfear Records</h1>
          <nav className="shop-nav" aria-label="Shop">
            <button type="button" className="hud-btn" onClick={() => navigate("/swipe")}>
              Swipe for records
            </button>
          </nav>
          <div className="tools">
            <label className="search-wrap">
              <span className="sr-only">Search artist or title</span>
              <input
                type="search"
                placeholder="Search artist or title"
                value={sky.q}
                onChange={(event) => retune({ q: event.target.value })}
              />
            </label>
            <button
              type="button"
              className="hud-btn"
              aria-pressed={list}
              onClick={() => {
                const qs = location.hash.includes("?") ? `?${location.hash.split("?")[1]}` : "";
                navigate(list ? `/${qs}` : `/browse${qs}`);
              }}
            >
              {list ? "Browse as sky" : "Browse as list"}
            </button>
            <button type="button" className="hud-btn" onClick={() => navigate("/swipe")}>
              Swipe for records
            </button>
          </div>
          <nav className="constellations" aria-label="Genre constellations">
            <button type="button" className={sky.genre === "all" ? "is-active" : ""} onClick={() => retune({ genre: "all" })}>
              All skies
            </button>
            {GENRES.map((genre) => (
              <span key={genre} className="constellation-bit">
                <span className="star-dot" aria-hidden="true" />
                <button type="button" className={sky.genre === genre ? "is-active" : ""} onClick={() => retune({ genre })}>
                  {genreLabel(genre)}
                </button>
              </span>
            ))}
          </nav>
          <nav className="constellations price-hud" aria-label="Price band">
            {PRICE_BANDS.map((band, index) => (
              <span key={band.id} className="constellation-bit">
                {index > 0 ? <span className="star-dot" aria-hidden="true" /> : null}
                <button type="button" className={sky.band === band.id ? "is-active" : ""} onClick={() => retune({ band: band.id })}>
                  {band.label}
                </button>
              </span>
            ))}
          </nav>
          <p className="sky-label" aria-live="polite">
            {skyLabel(sky.genre, sky.band, list)}
          </p>
          {shown.length === 0 ? (
            <p className="no-results">No records match that search.</p>
          ) : (
            <div className="orbit" aria-label="Example records">
              {shown.map((product, index) => {
                const slot = SLOTS[index % SLOTS.length];
                return (
                  <button
                    key={product.id}
                    type="button"
                    className="planet"
                    style={{ ["--x" as string]: slot.x, ["--y" as string]: slot.y, ["--size" as string]: slot.size, ["--delay" as string]: slot.delay }}
                    onClick={() => navigate(`/record/${product.id}`)}
                  >
                    <span className="planet-vis">
                      <span className="disc">
                        <img className="surface" src={coverUrl(product, 480)} alt="" />
                        <span className="grooves" />
                        <span className="label-mark" style={{ background: product.cover.b }}>
                          {product.cover.monogram}
                        </span>
                        <span className="hole" />
                      </span>
                    </span>
                    <span className="planet-meta">
                      <span className="artist">{product.artist}</span>
                      <span className="title">{product.title}</span>
                      <span className="price">
                        {formatPrice(product.pricePence)}
                        {product.status === "sold" ? " · Sold" : ""}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
          <p className="foot">Stratosfear Records · Chris Faulkes · Mansfield, UK · Example items, not for sale yet</p>
        </main>
      )}

      {record ? (
        <>
          <button type="button" className="backdrop" aria-label="Close panel" onClick={() => navigate("/")} />
          <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="rp-title">
            <button type="button" className="drawer-close" onClick={() => navigate("/")}>
              Close
            </button>
            <div className="turntable">
              <div className="tt-platter">
                <img src={coverUrl(record, 640)} alt="" />
              </div>
              <div className="tt-arm" aria-hidden="true" />
            </div>
            <p className="badge">Example stock — prototype</p>
            <p className="rp-artist">{record.artist}</p>
            <h2 id="rp-title">{record.title}</h2>
            <p className="rp-meta">
              {genreLabel(record.genre)} · {record.format} · {record.catalogNumber}
            </p>
            <p>{record.grade}</p>
            <p className="rp-price">{formatPrice(record.pricePence)}</p>
            <p>{record.blurb}</p>
            {record.status === "sold" ? (
              <button type="button" className="btn-primary" disabled>
                Sold
              </button>
            ) : cargo.ids.includes(record.id) ? (
              <button type="button" className="btn-primary" onClick={() => navigate("/cargo")}>
                In the cargo hold
              </button>
            ) : (
              <button type="button" className="btn-primary" onClick={() => void cargo.add(record.id)}>
                Add to cargo
              </button>
            )}
          </aside>
        </>
      ) : null}

      {cargoOpen ? (
        <>
          <button type="button" className="backdrop" aria-label="Close panel" onClick={() => navigate("/")} />
          <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="cargo-title">
            <button type="button" className="drawer-close" onClick={() => navigate("/")}>
              Close
            </button>
            <h2 id="cargo-title">Cargo hold</h2>
            <p className="badge">Example stock — prototype</p>
            {cargo.records.length === 0 ? (
              <p className="cargo-empty">Cargo hold is empty. Choose a record from the sky, or swipe for records.</p>
            ) : (
              <ul className="cargo-list">
                {cargo.records.map((product) => (
                  <li key={product.id}>
                    <img className="cargo-thumb" src={coverUrl(product, 160)} alt="" />
                    <p className="cargo-item-title">
                      <strong>{product.title}</strong>
                      <span>{product.artist}</span>
                    </p>
                    <p className="cargo-item-price">{formatPrice(product.pricePence)}</p>
                    <button type="button" className="hud-btn" onClick={() => void cargo.remove(product.id)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {cargo.records.length > 0 ? (
              <div className="cargo-footer">
                <p className="total">
                  Total <span>{formatPrice(cargo.totalPence)}</span>
                </p>
                <button type="button" className="btn-primary" onClick={() => setNotice(true)}>
                  Dock & checkout
                </button>
              </div>
            ) : null}
          </aside>
        </>
      ) : null}

      {notice ? (
        <div className="notice" role="alertdialog" aria-modal="true" aria-labelledby="notice-text">
          <p id="notice-text">
            Checkout is coming soon. This preview does not take payment, and the records in the hold are examples.
          </p>
          <button type="button" className="btn-primary" onClick={() => setNotice(false)}>
            Close
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Starfield() {
  const [node, setNode] = useState<HTMLCanvasElement | null>(null);
  useEffect(() => {
    if (!node) return;
    const canvas = node;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let alive = true;
    const stars = Array.from({ length: 140 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.3 + 0.2,
      s: Math.random() * 0.15 + 0.02,
      a: 0.25 + Math.random() * 0.75,
    }));
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function paint() {
      if (!alive) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx!.clearRect(0, 0, w, h);
      for (const star of stars) {
        if (!reduced) {
          star.y += star.s * 0.002;
          if (star.y > 1) star.y = 0;
        }
        ctx!.globalAlpha = star.a;
        ctx!.fillStyle = "#e8dcc8";
        ctx!.beginPath();
        ctx!.arc(star.x * w, star.y * h, star.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalAlpha = 1;
      if (!reduced) frame = requestAnimationFrame(paint);
    }
    resize();
    paint();
    window.addEventListener("resize", resize);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [node]);
  return <canvas ref={setNode} className="starfield" aria-hidden="true" />;
}
