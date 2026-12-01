import { useEffect, useRef, useState, type PointerEvent } from "react";
import { buyLabel, filterProducts, formatPrice, GENRES, genreLabel, PRICE_BANDS, priceLine, SORTS, type PriceBandId, type Product, type SortId } from "../../../shared/types.ts";
import { Dialog } from "../components/Dialog.tsx";
import { SiteFooter } from "../components/SiteFooter.tsx";
import { Sleeve } from "../components/Sleeve.tsx";
import { navigate } from "../lib/route.ts";
import { swipeDecision, withPhotosFirst } from "../lib/swipe.ts";
import { prefersReducedMotion } from "../lib/quality.ts";
import { useCargo, useCatalog } from "../state.tsx";

type Phase = "setup" | "deck" | "end";

export function SwipePage() {
  const { products } = useCatalog();
  const cargo = useCargo();
  const [genre, setGenre] = useState("any");
  const [band, setBand] = useState<PriceBandId>("any");
  const [sort, setSort] = useState<SortId>("popular");
  const [phase, setPhase] = useState<Phase>("deck");
  const [deck, setDeck] = useState<Product[]>([]);
  const [index, setIndex] = useState(0);
  const [empty, setEmpty] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [live, setLive] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [touch, setTouch] = useState(false);
  const gesture = useRef({ id: -1, originX: 0, originY: 0, dx: 0, dy: 0, moved: false, suppressClick: false });
  const busy = useRef(false);
  const phaseRef = useRef(phase);
  const detailRef = useRef(detail);
  const indexRef = useRef(index);
  const deckRef = useRef(deck);
  phaseRef.current = phase;
  detailRef.current = detail;
  indexRef.current = index;
  deckRef.current = deck;

  const current = deck[index];
  const topRef = useRef<Product | null>(null);
  topRef.current = current ?? null;
  const bandLabel = PRICE_BANDS.find((item) => item.id === band)?.label ?? "Any";

  useEffect(() => {
    document.body.classList.add("is-locked");
    return () => document.body.classList.remove("is-locked");
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(pointer: coarse)");
    const sync = () => setTouch(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const key = event.key;
      const left = key === "ArrowLeft" || key === "Left";
      const right = key === "ArrowRight" || key === "Right";
      if (!left && !right && key !== "Escape" && key !== "Enter") return;
      if (key === "Escape") {
        if (detailRef.current) {
          event.preventDefault();
          setDetail(null);
          return;
        }
        return;
      }
      if (detailRef.current || phaseRef.current !== "deck" || !topRef.current) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (left || right) {
        event.preventDefault();
        event.stopPropagation();
        void commit(left ? "left" : "right");
      } else if (key === "Enter") {
        setDetail(topRef.current);
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  function availableDeck(source: Product[]) {
    const held = new Set(cargo.ids);
    return source.filter((product) => product.status === "in_stock" && !held.has(product.id));
  }

  useEffect(() => {
    const next = withPhotosFirst(availableDeck(filterProducts(products, { genre, band, sort })));
    setDeck(next);
    setIndex(0);
    setEmpty(next.length === 0);
    setPhase(next.length ? "deck" : "end");
  }, [products, genre, band, sort]);

  async function commit(dir: "left" | "right") {
    const product = deckRef.current[indexRef.current];
    if (!product || busy.current) return;
    busy.current = true;
    const id = product.id;
    const title = product.title;
    const from = indexRef.current;
    if (dir === "right") {
      const result = await cargo.add(id);
      if (result === "added") setLive(`Added ${title} to the cargo hold`);
      else if (result === "duplicate") setLive(`Already in the cargo hold. ${title}`);
      else if (result === "sold") setLive(`${title} is sold`);
    } else {
      setLive(`Skipped ${title}`);
    }
    const reduced = prefersReducedMotion();
    if (!reduced) await new Promise((resolve) => window.setTimeout(resolve, 220));
    setDrag({ x: dir === "right" ? window.innerWidth : -window.innerWidth, y: 24, active: false });
    window.setTimeout(() => {
      const following = from + 1;
      if (following >= deckRef.current.length) {
        setEmpty(false);
        setPhase("end");
      }
      setIndex(following);
      setDrag({ x: 0, y: 0, active: false });
      busy.current = false;
    }, reduced ? 0 : 180);
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (busy.current || event.button !== 0) return;
    gesture.current = { id: event.pointerId, originX: event.clientX, originY: event.clientY, dx: 0, dy: 0, moved: false, suppressClick: false };
    setDrag({ x: 0, y: 0, active: true });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (gesture.current.id !== event.pointerId) return;
    const dx = event.clientX - gesture.current.originX;
    const dy = event.clientY - gesture.current.originY;
    gesture.current.dx = dx;
    gesture.current.dy = dy;
    if (Math.hypot(dx, dy) > 12) gesture.current.moved = true;
    setDrag({ x: dx, y: dy, active: true });
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    if (gesture.current.id !== event.pointerId) return;
    const width = (event.currentTarget as HTMLElement).offsetWidth || 280;
    const limit = Math.min(120, Math.max(72, width * 0.28));
    const fromMove = gesture.current.dx;
    const fromUp = event.clientX - gesture.current.originX;
    const upLooksReal = event.clientX !== 0 || Math.abs(gesture.current.originX) < 40;
    const dx = gesture.current.moved ? fromMove : upLooksReal ? fromUp : fromMove;
    const dragged = gesture.current.moved || Math.abs(dx) > 12 || Math.abs(gesture.current.dy) > 12;
    gesture.current.id = -1;
    gesture.current.suppressClick = dragged;
    const decision = swipeDecision(dx, limit);
    if (!dragged || decision === "tap") {
      setDrag({ x: 0, y: 0, active: false });
      if (!dragged) setDetail(deckRef.current[indexRef.current] ?? null);
      return;
    }
    if (decision === "right") void commit("right");
    else if (decision === "left") void commit("left");
    else setDrag({ x: 0, y: 0, active: false });
  }

  function onClick(event: { preventDefault: () => void; stopPropagation: () => void }) {
    if (!gesture.current.suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    gesture.current.suppressClick = false;
  }

  const threshold = 90;
  const tilt = Math.max(-1, Math.min(1, drag.x / threshold));

  return (
    <section className="swipe" aria-labelledby="swipe-title">
      <div className="swipe-bay">
      <div className="swipe-top">
        <button type="button" className="hud-btn explore-sky" onClick={() => navigate("/sky")}>
          Explore the sky
        </button>
      </div>
      <h2 id="swipe-title" className="sr-only">Swipe for records</h2>
      <button type="button" className="hud-btn filters-launch" onClick={() => setFiltersOpen(true)}>
        Filters
      </button>
      <div className="swipe-filters desk-filters">
        <fieldset className="field">
          <legend>Genre</legend>
          <div className="chips">
            <button type="button" className="chip" aria-pressed={genre === "any"} onClick={() => setGenre("any")}>
              Any
            </button>
            {GENRES.map((item) => (
              <button key={item} type="button" className="chip" aria-pressed={genre === item} onClick={() => setGenre(item)}>
                {genreLabel(item)}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset className="field">
          <legend>Price</legend>
          <div className="chips">
            {PRICE_BANDS.map((item) => (
              <button key={item.id} type="button" className="chip" aria-pressed={band === item.id} onClick={() => setBand(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="swipe-sort">
          <span className="sr-only">Sort</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortId)}>
            {SORTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {phase === "deck" && current ? (
        <div className="deck-live">
          <p className="deck-summary">
            {genreLabel(genre)} · {bandLabel} · {deck.length - index} left
          </p>
          {touch ? null : <p className="deck-hint">Drag, use the buttons, or the arrow keys. Tap a card for details.</p>}
          <div className="deck-stack" aria-label="Record deck">
            {deck.slice(index, index + 3).map((product, depth) => {
              const top = depth === 0;
              return (
                <article
                  key={product.id}
                  className={`deck-card ${top ? "is-top" : depth === 1 ? "is-back1" : "is-back2"}`}
                  tabIndex={top ? 0 : -1}
                  aria-hidden={top ? undefined : true}
                  aria-label={
                    top
                      ? `${product.artist}, ${product.title}. ${genreLabel(product.genre)}. ${product.grade}. ${formatPrice(product.pricePence)}. Left skips, right adds to cargo.`
                      : undefined
                  }
                  style={
                    top
                      ? {
                          transform: `translate3d(${drag.x}px, ${drag.y * 0.25}px, 0) rotate(${drag.x / 18}deg)`,
                          transition: drag.active ? "none" : "transform 220ms ease",
                        }
                      : undefined
                  }
                  onPointerDown={top ? onPointerDown : undefined}
                  onPointerMove={top ? onPointerMove : undefined}
                  onPointerUp={top ? onPointerUp : undefined}
                  onPointerCancel={top ? onPointerUp : undefined}
                  onClick={top ? onClick : undefined}
                >
                  {top ? (
                    <span className="stamp stamp-skip" style={{ opacity: Math.max(0, -tilt) }}>
                      Skip
                    </span>
                  ) : null}
                  {top ? (
                    <span className="stamp stamp-cargo" style={{ opacity: Math.max(0, tilt) }}>
                      To cargo
                    </span>
                  ) : null}
                  <Sleeve id={product.id} photo={product.photos[0]} eager={top} sizes="360px" alt="" />
                  {top ? (
                    <>
                      <p className="artist">{product.artist}</p>
                      <h3>{product.title}</h3>
                      <p className="meta">
                        <span>
                          {genreLabel(product.genre)} · {product.grade}
                        </span>
                        <span className="price">
                          {priceLine(product)}
                          {product.listingType === "auction" ? " · Auction" : ""}
                        </span>
                      </p>
                      {cargo.ids.includes(product.id) ? <p className="fine">In the cargo hold</p> : null}
                    </>
                  ) : null}
                </article>
              );
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            {live}
          </p>
          <div className="deck-actions">
            <button type="button" onClick={() => void commit("left")}>
              <span className="orb" aria-hidden="true">
                ✕
              </span>
              Skip
            </button>
            <button type="button" onClick={() => void commit("right")}>
              <span className="orb orb-cargo" aria-hidden="true">
                ◉
              </span>
              Cargo
            </button>
          </div>
        </div>
      ) : null}

      {phase === "end" ? (
        <div className="end-card">
          <h3>{empty ? "Nothing in that band" : "That’s the end of this deck"}</h3>
          <p className="note">
            {empty
              ? "Nothing in stock matches that genre and price. Widen the filters above."
              : "Change the filters above, or look through the cargo hold."}
          </p>
          <div className="actions">
            <button type="button" className="quiet" onClick={() => navigate("/cargo")}>
              View cargo hold
            </button>
          </div>
        </div>
      ) : null}

      <SiteFooter />
      </div>
      {filtersOpen ? (
        <div className="filter-sheet">
          <button type="button" className="nav-back" aria-label="Close filters" onClick={() => setFiltersOpen(false)} />
          <div className="filter-panel" role="dialog" aria-modal="true" aria-label="Filters">
            <div className="swipe-filters">
              <fieldset className="field">
                <legend>Genre</legend>
                <div className="chips">
                  <button type="button" className="chip" aria-pressed={genre === "any"} onClick={() => setGenre("any")}>
                    Any
                  </button>
                  {GENRES.map((item) => (
                    <button key={item} type="button" className="chip" aria-pressed={genre === item} onClick={() => setGenre(item)}>
                      {genreLabel(item)}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="field">
                <legend>Price</legend>
                <div className="chips">
                  {PRICE_BANDS.map((item) => (
                    <button key={item.id} type="button" className="chip" aria-pressed={band === item.id} onClick={() => setBand(item.id)}>
                      {item.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="swipe-sort">
                <span className="sr-only">Sort</span>
                <select value={sort} onChange={(event) => setSort(event.target.value as SortId)}>
                  {SORTS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button type="button" className="btn-primary" onClick={() => setFiltersOpen(false)}>
              Show records
            </button>
          </div>
        </div>
      ) : null}
      {detail ? (
        <Dialog title={detail.title} onClose={() => setDetail(null)}>
          <p className="artist">{detail.artist}</p>
          <p>{detail.blurb}</p>
          <p>
            {detail.format} · {detail.grade} · {priceLine(detail)}
            {detail.listingType === "auction" ? " · Auction" : ""}
            {detail.buyUrl ? (
              <>
                {" "}
                <a href={detail.buyUrl} target="_blank" rel="noreferrer">
                  {buyLabel(detail.listingType)}
                </a>
              </>
            ) : null}
          </p>
          <div className="actions">
            <button type="button" className="primary" onClick={() => void cargo.add(detail.id)}>
              Add to cargo
            </button>
            <a className="quiet" href={`#/record/${detail.id}`}>
              Full page
            </a>
          </div>
        </Dialog>
      ) : null}
    </section>
  );
}
