import { useEffect, useMemo, useRef, useState } from "react";
import { quoteBasket } from "../../../shared/basket.ts";
import { CHECKOUT_ENABLED } from "../../../shared/checkout.ts";
import { POSTAGE_SERVICES, type PostageService } from "../../../shared/postage.ts";
import { PAGE_META } from "../../../shared/seo.ts";
import { buyLabel, filterProducts, formatPrice, GENRES, genreLabel, isSortId, pageOf, PRICE_BANDS, priceLine, SORTS } from "../../../shared/types.ts";
import { Sleeve } from "../components/Sleeve.tsx";
import { SiteFooter } from "../components/SiteFooter.tsx";
import { SiteNav } from "../components/SiteNav.tsx";
import { browsePath, readBrowse, type BrowseState } from "../lib/browse.ts";
import { toggleAmbient } from "../lib/audio.ts";
import { navigate, type Route } from "../lib/route.ts";
import { useCargo, useCatalog } from "../state.tsx";
import { FeaturedPage } from "../pages/FeaturedPage.tsx";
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

function BasketFooter({
  records,
  service,
  onService,
  code,
  onCode,
}: {
  records: { id: string; format: string; pricePence: number; listingType?: "fixed" | "auction"; title: string }[];
  service: PostageService;
  onService: (service: PostageService) => void;
  code: string;
  onCode: (code: string) => void;
}) {
  const quote = quoteBasket(records, service, code);
  const known = code.trim() !== "" && !quote.codeApplied;
  return (
    <div className="cargo-footer">
      <label className="basket-code">
        Discount code
        <input value={code} onChange={(event) => onCode(event.target.value)} autoCapitalize="characters" spellCheck={false} />
      </label>
      {quote.codeApplied ? <p className="basket-note">SR10 applied. 10% off the records, not the postage.</p> : null}
      {known ? <p className="basket-note">That code is not recognised.</p> : null}
      <label className="basket-code">
        Postage
        <select value={service} onChange={(event) => onService(event.target.value as PostageService)}>
          {POSTAGE_SERVICES.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <p className="basket-note">{quote.postageSummary}</p>
      <p className="basket-line">
        Records <span>{formatPrice(quote.recordsPence)}</span>
      </p>
      <p className="basket-line">
        SR10 <span>{quote.discountPence ? `−${formatPrice(quote.discountPence)}` : formatPrice(0)}</span>
      </p>
      <p className="basket-line">
        Combined postage <span>{formatPrice(quote.postagePence)}</span>
      </p>
      <p className="total">
        To pay <span>{formatPrice(quote.totalPence)}</span>
      </p>
      {quote.auctionIds.length > 0 ? <p className="basket-note">Auctions in the hold are bid on eBay. They are not in this total.</p> : null}
      {CHECKOUT_ENABLED ? (
        <button type="button" className="btn-primary">
          Pay with Stripe test checkout
        </button>
      ) : (
        <button type="button" className="btn-primary" disabled>
          Checkout is switched off
        </button>
      )}
    </div>
  );
}

export function Vault({ route }: { route: Route }) {
  const { products, ready } = useCatalog();
  const cargo = useCargo();
  const [arrived, setArrived] = useState(false);
  const [sound, setSound] = useState(false);
  const [notice, setNotice] = useState(false);
  const [postageService, setPostageService] = useState<PostageService>("uk-tracked");
  const [discountCode, setDiscountCode] = useState("");
  const sky = readBrowse(location.hash);
  const list = sky.layout === "list";
  const recordId = route.name === "record" ? route.id : null;
  const cargoOpen = route.name === "cargo";
  const swipe = route.name === "swipe";
  const info = route.name === "page" && route.page !== "featured" ? route.page : null;
  const featured = route.name === "page" && route.page === "featured";
  const post = route.name === "post" ? route.slug : null;
  const navCurrent = info || (featured ? "featured" : swipe ? "shop" : "");
  const sheetFrom = useRef<"swipe" | "sky">("swipe");
  if (route.name === "swipe") sheetFrom.current = "swipe";
  if (route.name === "home" || route.name === "browse") sheetFrom.current = "sky";
  const record = products.find((item) => item.id === recordId) ?? null;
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
  const pull = useRef({ y: 0, top: 0, id: -1 });

  useEffect(() => {
    if (!record && !cargoOpen) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const drawer = document.querySelector<HTMLElement>(".drawer");
    drawer?.querySelector<HTMLButtonElement>(".drawer-close")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSheet.current();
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
      previous?.focus();
    };
  }, [record, cargoOpen]);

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
    document.title = meta
      ? meta.title
      : route.name === "record" && record
        ? `${record.artist} — ${record.title} | Stratosfear Records`
        : route.name === "cargo"
          ? "Cargo hold — Stratosfear Records"
          : route.name === "post"
            ? "Not published | Stratosfear Records"
            : list
              ? "The vault — Stratosfear Records"
              : "Stratosfear Records";
    if (meta) document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  }, [route, list, record]);

  function retune(next: Partial<BrowseState>, keepPage = false) {
    const layout = next.layout ?? (list ? "list" : "sky");
    const path = route.name === "record" ? `/record/${recordId}` : layout === "list" ? "/browse" : "/sky";
    const pageNumber = keepPage ? (next.page ?? sky.page) : 1;
    navigate(browsePath(path, sky, { ...next, page: pageNumber, layout }));
  }

  function openRecord(id: string) {
    navigate(browsePath(`/record/${encodeURIComponent(id)}`, sky, { layout: list ? "list" : "sky" }));
  }

  function closePanel() {
    if (sheetFrom.current === "swipe") {
      navigate("/swipe");
      return;
    }
    navigate(browsePath(sky.layout === "list" ? "/browse" : "/sky", sky, { layout: sky.layout }));
  }

  return (
    <div className={`${arrived ? "vault is-here" : "vault is-arriving"}${list ? " is-list" : ""}`}>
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
      <SiteNav current={navCurrent} />
      <p className="promo-strip">Code SR10 — 10% off the records. Postage stays at the full eBay rate.</p>

      {info ? (
        <InfoPage id={info} />
      ) : featured ? (
        <FeaturedPage />
      ) : post ? (
        <PostPage slug={post} />
      ) : swipe ? (
        <SwipePage />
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
              Back to swipe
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
                      <Sleeve id={product.id} photo={product.photos[0]} eager={index === 0} alt="" />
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
            onPointerDown={pullStart}
            onPointerUp={pullEnd}
          >
            <div className="drawer-bar">
              <button type="button" className="drawer-close" aria-label="Close" onClick={closePanel}>
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div className="turntable">
              <div className="tt-platter">
                <Sleeve id={record.id} photo={record.photos[0]} eager sizes="280px" alt="" />
              </div>
              <div className="tt-arm" aria-hidden="true" />
            </div>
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
            <h2 id="cargo-title">Cargo hold</h2>
            {cargo.records.length === 0 ? (
              <p className="cargo-empty">Cargo hold is empty. Choose a record from the sky, or swipe for records.</p>
            ) : (
              <ul className="cargo-list">
                {cargo.records.map((product) => (
                  <li key={product.id}>
                    <Sleeve id={product.id} photo={product.photos[0]} sizes="56px" alt="" />
                    <p className="cargo-item-title">
                      <strong>{product.title}</strong>
                      <span>{product.artist}</span>
                    </p>
                    <p className="cargo-item-price">{priceLine(product)}</p>
                    <button type="button" className="hud-btn" onClick={() => void cargo.remove(product.id)}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {cargo.records.length > 0 ? (
              <BasketFooter
                records={cargo.records}
                service={postageService}
                onService={setPostageService}
                code={discountCode}
                onCode={setDiscountCode}
              />
            ) : null}
          </aside>
        </>
      ) : null}

      {notice ? (
        <div className="notice" role="alertdialog" aria-modal="true" aria-labelledby="notice-text">
          <p id="notice-text">
            Checkout is coming soon. This preview does not take payment. Buy a record on its eBay listing.
          </p>
          <button type="button" className="btn-primary" onClick={() => setNotice(false)}>
            Close
          </button>
        </div>
      ) : null}
    </div>
  );
}

