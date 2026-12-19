import { useEffect, useMemo, useRef, useState } from "react";
import { cardPhoto } from "../../../shared/images.ts";
import { PAGE_META } from "../../../shared/seo.ts";
import { buyLabel, filterProducts, GENRES, genreLabel, isSortId, PAGE_SIZE, pageOf, PRICE_BANDS, priceLine, SORTS, type PriceBandId, type SortId } from "../../../shared/types.ts";
import { BasketPanel } from "../components/BasketPanel.tsx";
import { Sleeve } from "../components/Sleeve.tsx";
import { SiteFooter } from "../components/SiteFooter.tsx";
import { SiteNav } from "../components/SiteNav.tsx";
import { browsePath, readBrowse, type BrowseState } from "../lib/browse.ts";
import { toggleAmbient } from "../lib/audio.ts";
import { navigate, type Route } from "../lib/route.ts";
import { buildCrate, crateGesture, crateLabel, gestureAxis, stepRecordId, type CrateMove, type GestureAxis } from "../lib/swipe.ts";
import { useCargo, useCatalog } from "../state.tsx";
import { postBySlug } from "../content/pages.ts";
import { InfoPage, PostPage } from "../pages/InfoPage.tsx";
import { SwipePage } from "../pages/SwipePage.tsx";

const logo = `${import.meta.env.BASE_URL}img/logo-128.webp`;

function skyLabel(genre: string, band: string, list: boolean): string {
  const place = list ? "the record vault" : "the sky";
  if (genre === "all" && band === "any") return list ? "The shelves of the vault" : "Drifting the whole sky";
  const genreBit = genre === "all" ? "every constellation" : `the ${genreLabel(genre)} constellation`;
  const priceBit = band === "any" ? "" : ` · ${PRICE_BANDS.find((item) => item.id === band)?.label ?? ""}`;
  return `Entering ${genreBit}${priceBit} · ${place}`;
}

export function Vault({ route }: { route: Route }) {
  const { products, ready } = useCatalog();
  const cargo = useCargo();
  const [arrived, setArrived] = useState(false);
  const [sound, setSound] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [photoPick, setPhotoPick] = useState<{ id: string; index: number }>({ id: "", index: 0 });
  const [crateGenre, setCrateGenre] = useState("any");
  const [crateBand, setCrateBand] = useState<PriceBandId>("any");
  const [crateSort, setCrateSort] = useState<SortId>("popular");
  const [crateIndex, setCrateIndex] = useState(0);
  const sky = readBrowse(location.hash, location.search);
  const list = sky.layout === "list";
  const recordId = route.name === "record" ? route.id : null;
  const cargoOpen = route.name === "cargo";
  const swipe = route.name === "swipe";
  const info = route.name === "page" ? route.page : null;
  const post = route.name === "post" ? route.slug : null;
  const navCurrent = info || (swipe ? "shop" : "");
  const sheetFrom = useRef<"swipe" | "sky">("swipe");
  const openedFrom = useRef<"crate" | "sky">("sky");
  if (route.name === "swipe") sheetFrom.current = "swipe";
  if (route.name === "home" || route.name === "browse") sheetFrom.current = "sky";
  const record = products.find((item) => item.id === recordId) ?? null;
  const photoIndex = record && photoPick.id === record.id ? Math.min(photoPick.index, Math.max(record.photos.length - 1, 0)) : 0;
  const formats = useMemo(() => [...new Set(products.map((item) => item.format))].sort(), [products]);
  const grades = useMemo(() => [...new Set(products.map((item) => item.grade))].sort(), [products]);

  const matched = useMemo(
    () =>
      filterProducts(products, {
        genre: sky.genre,
        band: sky.band,
        q: sky.q,
        format: sky.format,
        grade: sky.grade,
        sort: sky.sort,
      }),
    [products, sky.genre, sky.band, sky.q, sky.format, sky.grade, sky.sort],
  );
  const page = pageOf(matched, sky.page);
  const crateDeck = useMemo(
    () => buildCrate(products, { genre: crateGenre, band: crateBand, sort: crateSort }),
    [products, crateGenre, crateBand, crateSort],
  );
  const fromCrate = Boolean(record) && openedFrom.current === "crate";
  const showCrate = swipe || fromCrate;
  const detailList = fromCrate ? crateDeck : matched;
  const detailIndex = record ? detailList.findIndex((item) => item.id === record.id) : -1;

  useEffect(() => {
    if (crateDeck.length === 0) {
      if (crateIndex !== 0) setCrateIndex(0);
      return;
    }
    if (crateIndex > crateDeck.length - 1) setCrateIndex(crateDeck.length - 1);
  }, [crateDeck.length, crateIndex]);

  useEffect(() => {
    const id = window.setTimeout(() => setArrived(true), 40);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!record && !cargoOpen) return;
    const scrollY = window.scrollY;
    document.body.classList.add("sheet-open");
    document.body.style.top = `-${scrollY}px`;
    return () => {
      document.body.classList.remove("sheet-open");
      document.body.style.top = "";
      window.scrollTo(0, scrollY);
    };
  }, [record, cargoOpen]);

  const closeSheet = useRef(closePanel);
  closeSheet.current = closePanel;
  const stepDetailRef = useRef<(move: CrateMove) => void>(() => {});
  const pull = useRef({ y: 0, top: 0, id: -1 });
  const detailGesture = useRef({ id: -1, x: 0, y: 0, dx: 0, dy: 0, axis: "none" as GestureAxis });

  useEffect(() => {
    if (!record && !cargoOpen) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const drawer = document.querySelector<HTMLElement>(".drawer");
    if (!drawer?.contains(document.activeElement)) {
      drawer?.querySelector<HTMLButtonElement>(".drawer-close")?.focus();
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSheet.current();
        return;
      }
      if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && record) {
        const tag = document.activeElement?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
        event.preventDefault();
        stepDetailRef.current(event.key === "ArrowRight" ? "next" : "prev");
        return;
      }
      if (event.key !== "Tab" || !drawer) return;
      const items = [...drawer.querySelectorAll<HTMLElement>("button, a, input, select, textarea")].filter(
        (el) => !el.hasAttribute("disabled"),
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (!document.querySelector(".drawer")) previous?.focus();
    };
  }, [record, cargoOpen]);

  function detailPointerDown(event: React.PointerEvent<HTMLElement>) {
    if ((event.target as HTMLElement).closest("button, a")) return;
    pullStart(event);
    if (event.button !== 0) return;
    detailGesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, dy: 0, axis: "none" };
  }
  function detailPointerMove(event: React.PointerEvent<HTMLElement>) {
    const g = detailGesture.current;
    if (g.id !== event.pointerId) return;
    g.dx = event.clientX - g.x;
    g.dy = event.clientY - g.y;
    const axis = gestureAxis(g.dx, g.dy, g.axis);
    if (axis !== g.axis) {
      g.axis = axis;
      if (axis === "x") event.currentTarget.setPointerCapture(event.pointerId);
    }
  }
  function detailPointerUp(event: React.PointerEvent<HTMLElement>) {
    const g = detailGesture.current;
    if (g.id !== event.pointerId) {
      pullEnd(event);
      return;
    }
    const axis = g.axis;
    const dx = g.dx;
    const dy = g.dy;
    g.id = -1;
    if (axis === "x") {
      const limit = Math.min(110, Math.max(64, event.currentTarget.offsetWidth * 0.18));
      const decision = crateGesture(dx, dy, limit);
      if (decision === "next" || decision === "prev") stepDetailRef.current(decision);
      return;
    }
    pullEnd(event);
  }

  function pullStart(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType === "mouse") return;
    pull.current = { y: event.clientY, top: event.currentTarget.scrollTop, id: event.pointerId };
  }
  function pullEnd(event: React.PointerEvent<HTMLElement>) {
    if (pull.current.id !== event.pointerId) return;
    const dy = event.clientY - pull.current.y;
    const top = pull.current.top;
    pull.current.id = -1;
    if (top <= 0 && dy > 78) closePanel();
  }

  useEffect(() => {
    const meta =
      route.name === "page" ? PAGE_META[route.page] : route.name === "swipe" && location.pathname.includes("/shop") ? PAGE_META.shop : route.name === "swipe" ? PAGE_META.home : undefined;
    const published = route.name === "post" ? postBySlug(route.slug) : undefined;
    const recordDescription =
      route.name === "record" && record
        ? `${record.artist} — ${record.title}. ${record.format || "Vinyl"}, grade ${record.grade}, ${priceLine(record)}. Used vinyl packed in Mansfield.`
        : "";
    document.title = meta
      ? meta.title
      : published
        ? `${published.title} | Stratosfear Records`
        : route.name === "record" && record
          ? `${record.artist} — ${record.title} | Stratosfear Records`
          : route.name === "cargo"
            ? "Cargo hold — Stratosfear Records"
            : route.name === "post"
              ? "Not published | Stratosfear Records"
              : list
                ? "The vault — Stratosfear Records"
                : "Stratosfear Records";
    const description = meta?.description || published?.description || recordDescription;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  }, [route, list, record]);

  function retune(next: Partial<BrowseState>, keepPage = false) {
    const layout = next.layout ?? (list ? "list" : "sky");
    const path = route.name === "record" ? `/record/${recordId}` : layout === "list" ? "/browse" : "/sky";
    const pageNumber = keepPage ? (next.page ?? sky.page) : 1;
    navigate(browsePath(path, sky, { ...next, page: pageNumber, layout }));
  }

  function openRecord(id: string) {
    openedFrom.current = "sky";
    navigate(browsePath(`/record/${encodeURIComponent(id)}`, sky, { layout: list ? "list" : "sky" }));
  }

  function stepDetail(move: CrateMove) {
    if (!record) return;
    const records = openedFrom.current === "crate" ? crateDeck : matched;
    const nextId = stepRecordId(
      records.map((item) => item.id),
      record.id,
      move,
    );
    if (!nextId) return;
    const nextIndex = records.findIndex((item) => item.id === nextId);
    if (openedFrom.current === "crate") {
      if (nextIndex >= 0) setCrateIndex(nextIndex);
      navigate(browsePath(`/record/${encodeURIComponent(nextId)}`, sky, { layout: "sky" }));
      return;
    }
    const nextPage = Math.floor(Math.max(nextIndex, 0) / PAGE_SIZE) + 1;
    navigate(browsePath(`/record/${encodeURIComponent(nextId)}`, sky, { page: nextPage, layout: list ? "list" : "sky" }));
  }
  stepDetailRef.current = stepDetail;

  function closePanel() {
    if (sheetFrom.current === "swipe") {
      navigate("/swipe");
      return;
    }
    navigate(browsePath(sky.layout === "list" ? "/browse" : "/sky", sky, { layout: sky.layout }));
  }

  return (
    <div className={`${arrived ? "vault is-here" : "vault is-arriving"}${list ? " is-list" : ""}`}>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="phone-bar">
        <button
          type="button"
          className="menu-btn"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <img src={logo} alt="" width={28} height={28} />
        </button>
        <button
          type="button"
          className={sound ? "hud-btn sound-btn is-on" : "hud-btn sound-btn"}
          aria-pressed={sound}
          aria-label={sound ? "Ambient on" : "Ambient off"}
          onClick={() => setSound(toggleAmbient())}
        >
          <span className="waves" aria-hidden="true">
            ♪
          </span>
          <span className="btn-label">{sound ? "Ambient on" : "Ambient off"}</span>
        </button>
        <button type="button" className="hud-btn cargo-btn" aria-label={`Basket, ${cargo.ids.length}`} onClick={() => navigate("/cargo")}>
          <span className="btn-label">Basket</span> <span className="count">{cargo.ids.length}</span>
        </button>
      </div>
      <SiteNav current={navCurrent} menuOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {info ? (
        <InfoPage id={info} />
      ) : post ? (
        <PostPage slug={post} />
      ) : showCrate ? (
        <SwipePage
          deck={crateDeck}
          index={crateDeck.length === 0 ? 0 : Math.min(crateIndex, crateDeck.length - 1)}
          genre={crateGenre}
          band={crateBand}
          sort={crateSort}
          onGenre={(value) => {
            setCrateGenre(value);
            setCrateIndex(0);
          }}
          onBand={(value) => {
            setCrateBand(value);
            setCrateIndex(0);
          }}
          onSort={(value) => {
            setCrateSort(value);
            setCrateIndex(0);
          }}
          onIndex={setCrateIndex}
          onOpen={(id) => {
            openedFrom.current = "crate";
            navigate(browsePath(`/record/${encodeURIComponent(id)}`, sky, { layout: "sky" }));
          }}
          suspended={Boolean(record)}
        />
      ) : (
        <main id="content" tabIndex={-1}>
          <header className="topbar">
            <img className="logo-mark" src={logo} alt="Stratosfear Records" width={72} height={72} />
          </header>
          <h1 className="sr-only">Stratosfear Records</h1>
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
                if (list && route.name !== "record") navigate(browsePath("/", sky, { layout: "sky" }));
                else navigate(browsePath("/browse", sky, { layout: "list" }));
              }}
            >
              {list ? "Browse as sky" : "Browse as list"}
            </button>
            <button type="button" className="hud-btn" onClick={() => navigate("/swipe")}>
              Back to the crate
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
          <div className="shelf-tools">
            <label>
              <span className="sr-only">Format</span>
              <select value={sky.format} onChange={(event) => retune({ format: event.target.value })}>
                <option value="any">Any format</option>
                {formats.map((format) => (
                  <option key={format} value={format}>
                    {format}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Grade</span>
              <select value={sky.grade} onChange={(event) => retune({ grade: event.target.value })}>
                <option value="any">Any grade</option>
                {grades.map((grade) => (
                  <option key={grade} value={grade}>
                    {grade}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="sr-only">Sort</span>
              <select
                value={sky.sort}
                onChange={(event) => retune({ sort: isSortId(event.target.value) ? event.target.value : "popular" })}
              >
                {SORTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className="sky-label" aria-live="polite">
            {skyLabel(sky.genre, sky.band, list)}
          </p>
          {!ready ? (
            <p className="no-results">Opening the shelves…</p>
          ) : page.total === 0 ? (
            <p className="no-results">No records match that search.</p>
          ) : (
            <>
              <p className="result-count">
                {page.start + 1}–{page.start + page.items.length} of {page.total}
              </p>
              <div className="orbit" aria-label="Records">
                {page.items.map((product, index) => (
                  <button
                    key={product.id}
                    type="button"
                    className="planet"
                    data-id={product.id}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      openRecord(event.currentTarget.dataset.id || product.id);
                    }}
                  >
                    <span className="planet-vis">
                      <Sleeve
                        id={product.id}
                        photo={product.photos[0]}
                        eager={index === 0}
                        alt={`${product.artist} — ${product.title}`}
                      />
                    </span>
                    <span className="planet-meta">
                      <span className="artist">{product.artist}</span>
                      <span className="title">{product.title}</span>
                      <span className="price">
                        {priceLine(product)}
                        {product.listingType === "auction" ? " · Auction" : ""}
                        {product.status === "sold" ? " · Sold" : ""}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
              <nav className="pager" aria-label="Record pages">
                <button type="button" className="hud-btn" disabled={page.page <= 1} onClick={() => retune({ page: page.page - 1 }, true)}>
                  Previous
                </button>
                <span>
                  Page {page.page} of {page.pages}
                </span>
                <button type="button" className="hud-btn" disabled={page.page >= page.pages} onClick={() => retune({ page: page.page + 1 }, true)}>
                  Next
                </button>
              </nav>
            </>
          )}
          <SiteFooter />
        </main>
      )}

      {record ? (
        <>
          <button type="button" className="backdrop" aria-label="Close panel" onClick={closePanel} />
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="rp-title"
            onPointerDown={detailPointerDown}
            onPointerMove={detailPointerMove}
            onPointerUp={detailPointerUp}
            onPointerCancel={detailPointerUp}
          >
            <div className="drawer-bar">
              {detailIndex >= 0 ? <p className="drawer-count">{crateLabel(detailIndex, detailList.length)}</p> : <span />}
              <button type="button" className="drawer-close" aria-label="Close" onClick={closePanel}>
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="turntable">
              <button
                type="button"
                className="crate-arrow is-prev"
                aria-label="Previous record"
                disabled={detailIndex <= 0}
                onClick={() => stepDetail("prev")}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <div className="tt-platter">
                <Sleeve id={record.id} photo={record.photos[photoIndex]} eager sizes="280px" alt={`${record.artist} — ${record.title}, photo ${photoIndex + 1}`} />
              </div>
              <div className="tt-arm" aria-hidden="true" />
              <button
                type="button"
                className="crate-arrow is-next"
                aria-label="Next record"
                disabled={detailIndex < 0 || detailIndex >= detailList.length - 1}
                onClick={() => stepDetail("next")}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
            {record.photos.length > 1 ? (
              <ul className="rp-photos" aria-label="Photos of this record">
                {record.photos.map((url, index) => (
                  <li key={url}>
                    <button
                      type="button"
                      className={index === photoIndex ? "rp-photo is-on" : "rp-photo"}
                      aria-label={`Photo ${index + 1} of ${record.photos.length}`}
                      aria-pressed={index === photoIndex}
                      onClick={() => setPhotoPick({ id: record.id, index })}
                    >
                      <img src={cardPhoto(url)} alt="" width={56} height={56} loading="lazy" decoding="async" />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="rp-artist">{record.artist}</p>
            <h2 id="rp-title">{record.title}</h2>
            <p className="rp-meta">
              {record.shelfGenre || genreLabel(record.genre)} · {record.format} · {record.catalogNumber}
            </p>
            <p>{record.grade}</p>
            <p className="rp-price">
              {priceLine(record)}
              {record.listingType === "auction" ? " · Auction" : ""}
            </p>
            <p>{record.blurb}</p>
            {record.buyUrl ? (
              <a className="btn-primary" href={record.buyUrl} target="_blank" rel="noreferrer">
                {buyLabel(record.listingType)}
              </a>
            ) : null}
            {record.status === "sold" ? (
              <button type="button" className="btn-primary" disabled>
                Sold
              </button>
            ) : cargo.ids.includes(record.id) ? (
              <button type="button" className="btn-primary" onClick={() => navigate("/cargo")}>
                In the basket
              </button>
            ) : (
              <button type="button" className="btn-primary" onClick={() => void cargo.add(record.id)}>
                Add to basket
              </button>
            )}
          </aside>
        </>
      ) : null}

      {cargoOpen ? (
        <>
          <button type="button" className="backdrop" aria-label="Close panel" onClick={closePanel} />
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cargo-title"
            onPointerDown={pullStart}
            onPointerUp={pullEnd}
          >
            <div className="drawer-bar">
              <button type="button" className="drawer-close" aria-label="Close" onClick={closePanel}>
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <h2 id="cargo-title">Basket</h2>
            {cargo.records.length === 0 ? (
              <p className="cargo-empty">Your basket is empty. Add a record from the crate, or from its page.</p>
            ) : (
              <ul className="cargo-list">
                {cargo.records.map((product) => (
                  <li key={product.id}>
                    <Sleeve id={product.id} photo={product.photos[0]} sizes="56px" alt={`${product.artist} — ${product.title}`} />
                    <p className="cargo-item-title">
                      <strong>{product.title}</strong>
                      <span>{product.artist}</span>
                    </p>
                    <p className="cargo-item-price">
                      {product.status === "sold" ? "Sold" : priceLine(product)}
                    </p>
                    <button type="button" className="hud-btn" onClick={() => void cargo.remove(product.id)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {cargo.records.length > 0 ? <BasketPanel records={cargo.records} /> : null}
          </aside>
        </>
      ) : null}
    </div>
  );
}

