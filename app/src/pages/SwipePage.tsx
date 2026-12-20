import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  GENRES,
  genreLabel,
  PRICE_BANDS,
  priceLine,
  SORTS,
  type PriceBandId,
  type Product,
  type SortId,
} from "../../../shared/types.ts";
import { SiteFooter } from "../components/SiteFooter.tsx";
import { Sleeve } from "../components/Sleeve.tsx";
import { navigate } from "../lib/route.ts";
import {
  crateCanStep,
  crateGesture,
  crateIndex,
  crateLabel,
  gestureAxis,
  neighbourPhotos,
  type CrateMove,
  type GestureAxis,
} from "../lib/swipe.ts";
import { prefersReducedMotion } from "../lib/quality.ts";
import { useCargo, useCatalog } from "../state.tsx";

type Props = {
  deck: Product[];
  index: number;
  genre: string;
  band: PriceBandId;
  sort: SortId;
  onGenre: (genre: string) => void;
  onBand: (band: PriceBandId) => void;
  onSort: (sort: SortId) => void;
  onIndex: (index: number) => void;
  onOpen: (id: string) => void;
  suspended?: boolean;
};

export function SwipePage({
  deck,
  index,
  genre,
  band,
  sort,
  onGenre,
  onBand,
  onSort,
  onIndex,
  onOpen,
  suspended = false,
}: Props) {
  const { ready } = useCatalog();
  const cargo = useCargo();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [live, setLive] = useState("");
  const gesture = useRef({ id: -1, x: 0, y: 0, dx: 0, dy: 0, axis: "none" as GestureAxis, suppress: false });
  const busy = useRef(false);
  const deckRef = useRef(deck);
  const indexRef = useRef(index);
  const suspendedRef = useRef(suspended);
  const onIndexRef = useRef(onIndex);
  const onOpenRef = useRef(onOpen);
  deckRef.current = deck;
  indexRef.current = index;
  suspendedRef.current = suspended;
  onIndexRef.current = onIndex;
  onOpenRef.current = onOpen;

  const current = deck[index];
  const upcoming = neighbourPhotos(deck, index).join("|");

  useEffect(() => {
    document.body.classList.add("is-locked");
    return () => document.body.classList.remove("is-locked");
  }, []);

  useEffect(() => {
    if (!upcoming) return;
    for (const url of upcoming.split("|")) {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
    }
  }, [upcoming]);

  useEffect(() => {
    setSlide(0);
    setDragging(false);
  }, [genre, band, sort]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (suspendedRef.current) return;
      const key = event.key;
      const left = key === "ArrowLeft" || key === "Left";
      const right = key === "ArrowRight" || key === "Right";
      if (!left && !right && key !== "Enter") return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (key === "Enter" && (tag === "BUTTON" || tag === "A")) return;
      if (!deckRef.current[indexRef.current]) return;
      if (left || right) {
        event.preventDefault();
        event.stopPropagation();
        step(left ? "prev" : "next");
      } else if (key === "Enter") {
        event.preventDefault();
        onOpenRef.current(deckRef.current[indexRef.current].id);
      }
    }
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  });

  function step(move: CrateMove) {
    const length = deckRef.current.length;
    const from = indexRef.current;
    if (!crateCanStep(from, length, move) || busy.current) return;
    const nextIndex = crateIndex(from, length, move);
    const next = deckRef.current[nextIndex];
    busy.current = true;
    const go = () => {
      onIndexRef.current(nextIndex);
      setSlide(0);
      setDragging(true);
      if (next) setLive(`${next.artist}. ${next.title}. ${crateLabel(nextIndex, length)}`);
      window.requestAnimationFrame(() => {
        setDragging(false);
        busy.current = false;
      });
    };
    if (prefersReducedMotion()) {
      go();
      return;
    }
    setDragging(false);
    setSlide(move === "next" ? -132 : 132);
    window.setTimeout(go, 150);
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (suspended || busy.current || event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button")) return;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, dy: 0, axis: "none", suppress: false };
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    const g = gesture.current;
    if (g.id !== event.pointerId) return;
    g.dx = event.clientX - g.x;
    g.dy = event.clientY - g.y;
    const axis = gestureAxis(g.dx, g.dy, g.axis);
    if (axis !== g.axis) {
      g.axis = axis;
      if (axis === "x") event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (g.axis === "x") {
      setDragging(true);
      setSlide(Math.max(-96, Math.min(96, g.dx)));
    }
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    const g = gesture.current;
    if (g.id !== event.pointerId) return;
    const width = event.currentTarget.offsetWidth || 320;
    const limit = Math.min(110, Math.max(64, width * 0.22));
    const axis = g.axis;
    const decision = crateGesture(g.dx, g.dy, limit);
    g.id = -1;
    g.suppress = axis !== "none";
    if (axis === "x" && (decision === "next" || decision === "prev") && crateCanStep(indexRef.current, deckRef.current.length, decision)) {
      step(decision);
      return;
    }
    setDragging(false);
    setSlide(0);
  }

  function onSleeveClick() {
    if (gesture.current.suppress) {
      gesture.current.suppress = false;
      return;
    }
    if (current) onOpen(current.id);
  }

  const bandLabel = PRICE_BANDS.find((item) => item.id === band)?.label ?? "Any";
  const held = current ? cargo.ids.includes(current.id) : false;

  return (
    <main className="swipe" id="content" tabIndex={-1} aria-labelledby="swipe-title">
      <div className="swipe-bay">
        <h1 id="swipe-title" className="sr-only">
          Stratosfear Records shop
        </h1>
        <button type="button" className="hud-btn explore-sky" onClick={() => navigate("/sky")}>
          Explore the sky
        </button>
        <div className="crate-tools">
          <button type="button" className="hud-btn filters-launch" onClick={() => setFiltersOpen(true)}>
            Filters
            {genre !== "any" || band !== "any" ? <span className="crate-dot" aria-hidden="true" /> : null}
          </button>
          <label className="swipe-sort">
            <span className="sr-only">Sort</span>
            <select value={sort} onChange={(event) => onSort(event.target.value as SortId)}>
              {SORTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {!ready && deck.length === 0 ? <p className="crate-count">Opening the shelves…</p> : null}

        {ready && deck.length === 0 ? (
          <div className="end-card">
            <h3>Nothing in that band</h3>
            <p className="note">Nothing in stock matches that genre and price. Widen the filters.</p>
            <div className="actions">
              <button type="button" className="quiet" onClick={() => setFiltersOpen(true)}>
                Filters
              </button>
              <button type="button" className="quiet" onClick={() => navigate("/cargo")}>
                View basket
              </button>
            </div>
          </div>
        ) : null}

        {current ? (
          <div className="crate-live">
            <p className="crate-count" aria-live="polite">
              {crateLabel(index, deck.length)}
              {genre !== "any" || band !== "any" ? (
                <span className="crate-filter-note">
                  {" "}
                  · {genreLabel(genre)} · {bandLabel}
                </span>
              ) : null}
            </p>
            <div className="crate-stage">
              <button
                type="button"
                className="crate-arrow is-prev"
                aria-label="Previous record"
                disabled={!crateCanStep(index, deck.length, "prev")}
                onClick={() => step("prev")}
              >
                <span aria-hidden="true">‹</span>
              </button>
              <article
                className="crate-card"
                aria-label={`${current.artist}, ${current.title}. ${genreLabel(current.genre)}. ${current.format}. ${current.grade}. ${priceLine(current)}.${held ? " In the basket." : ""}`}
                style={{
                  transform: `translate3d(${slide}px, 0, 0)`,
                  transition: dragging ? "none" : "transform 160ms var(--ease)",
                }}
              >
                <div
                  className="crate-sleeve"
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={onPointerUp}
                  onPointerCancel={onPointerUp}
                  onClick={onSleeveClick}
                >
                  <Sleeve
                    id={current.id}
                    photo={current.photos[0]}
                    eager
                    sizes="(max-width: 760px) 88vw, 420px"
                    alt={`${current.artist} — ${current.title}`}
                  />
                </div>
                <div className="crate-band">
                  <p className="artist">{current.artist}</p>
                  <h3>{current.title}</h3>
                  <p className="meta">
                    <span>
                      {genreLabel(current.genre)} · {current.format} · {current.grade}
                    </span>
                    <span className="price">
                      {priceLine(current)}
                      {current.listingType === "auction" ? " · Auction" : ""}
                    </span>
                  </p>
                  {held ? <p className="crate-held">In the basket</p> : null}
                </div>
              </article>
              <button
                type="button"
                className="crate-arrow is-next"
                aria-label="Next record"
                disabled={!crateCanStep(index, deck.length, "next")}
                onClick={() => step("next")}
              >
                <span aria-hidden="true">›</span>
              </button>
            </div>
            <div className="crate-actions">
              <button
                type="button"
                className={held ? "btn-primary crate-add is-held" : "btn-primary crate-add"}
                aria-pressed={held}
                onClick={() => {
                  if (held) navigate("/cargo");
                  else void cargo.add(current.id);
                }}
              >
                {held ? "In the basket" : "Add to basket"}
              </button>
              <button type="button" className="hud-btn crate-details" onClick={() => onOpen(current.id)}>
                Details
              </button>
            </div>
            <p className="sr-only" aria-live="polite">
              {live}
            </p>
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
                  <button type="button" className="chip" aria-pressed={genre === "any"} onClick={() => onGenre("any")}>
                    Any
                  </button>
                  {GENRES.map((item) => (
                    <button key={item} type="button" className="chip" aria-pressed={genre === item} onClick={() => onGenre(item)}>
                      {genreLabel(item)}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset className="field">
                <legend>Price</legend>
                <div className="chips">
                  {PRICE_BANDS.map((item) => (
                    <button key={item.id} type="button" className="chip" aria-pressed={band === item.id} onClick={() => onBand(item.id)}>
                      {item.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <label className="swipe-sort">
                <span className="sr-only">Sort</span>
                <select value={sort} onChange={(event) => onSort(event.target.value as SortId)}>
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
    </main>
  );
}
