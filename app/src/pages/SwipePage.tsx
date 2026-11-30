import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { filterProducts, formatPrice, GENRES, genreLabel, PRICE_BANDS, type PriceBandId, type Product } from "../../../shared/types.ts";
import { Dialog } from "../components/Dialog.tsx";
import { Sleeve } from "../components/Sleeve.tsx";
import { navigate } from "../lib/route.ts";
import { prefersReducedMotion } from "../lib/quality.ts";
import { useCargo, useCatalog } from "../state.tsx";

type Phase = "setup" | "deck" | "end";

export function SwipePage() {
  const { products } = useCatalog();
  const cargo = useCargo();
  const [genre, setGenre] = useState("any");
  const [band, setBand] = useState<PriceBandId>("any");
  const [phase, setPhase] = useState<Phase>("setup");
  const [deck, setDeck] = useState<Product[]>([]);
  const [index, setIndex] = useState(0);
  const [empty, setEmpty] = useState(false);
  const [detail, setDetail] = useState<Product | null>(null);
  const [drag, setDrag] = useState({ x: 0, y: 0, active: false });
  const [live, setLive] = useState("");
  const start = useRef({ x: 0, y: 0, pointer: -1, moved: false });
  const busy = useRef(false);

  const genres = useMemo(() => {
    const seen: string[] = [];
    for (const product of products) if (!seen.includes(product.genre)) seen.push(product.genre);
    return seen;
  }, [products]);

  const current = deck[index];
  const topRef = useRef<Product | null>(null);
  topRef.current = current ?? null;
  const bandLabel = PRICE_BANDS.find((item) => item.id === band)?.label ?? "Any";

  useEffect(() => {
    document.body.classList.add("is-locked");
    return () => document.body.classList.remove("is-locked");
  }, []);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (detail) return;
      if (event.key === "Escape") {
        navigate("/");
        return;
      }
      if (phase !== "deck" || !topRef.current) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        void commit("left");
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        void commit("right");
      } else if (event.key === "Enter") {
        setDetail(topRef.current);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function begin(event?: { preventDefault?: () => void; stopPropagation?: () => void }) {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    const next = filterProducts(products, { genre, band });
    setDeck(next);
    setIndex(0);
    setEmpty(next.length === 0);
    setPhase(next.length ? "deck" : "end");
  }

  async function commit(dir: "left" | "right") {
    const product = topRef.current;
    if (!product || busy.current) return;
    busy.current = true;
    const id = product.id;
    const title = product.title;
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
      const following = index + 1;
      if (following >= deck.length) {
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
    start.current = { x: event.clientX, y: event.clientY, pointer: event.pointerId, moved: false };
    setDrag({ x: 0, y: 0, active: true });
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (start.current.pointer !== event.pointerId) return;
    const x = event.clientX - start.current.x;
    const y = event.clientY - start.current.y;
    if (Math.hypot(x, y) > 12) start.current.moved = true;
    setDrag({ x, y, active: true });
  }

  function onPointerUp(event: PointerEvent<HTMLElement>) {
    if (start.current.pointer !== event.pointerId || !current) return;
    const x = event.clientX - start.current.x;
    const moved = start.current.moved;
    start.current.pointer = -1;
    const limit = Math.min(120, Math.max(72, (event.currentTarget as HTMLElement).offsetWidth * 0.28));
    if (!moved) {
      setDrag({ x: 0, y: 0, active: false });
      setDetail(current);
      return;
    }
    if (x >= limit) void commit("right");
    else if (x <= -limit) void commit("left");
    else setDrag({ x: 0, y: 0, active: false });
  }

  const threshold = 90;
  const tilt = Math.max(-1, Math.min(1, drag.x / threshold));

  return (
    <section className="swipe" aria-labelledby="swipe-title">
      <div className="swipe-bay">
      <div className="swipe-top">
        <button type="button" className="hud-btn" onClick={() => navigate("/")}>
          Back to the sky
        </button>
        <p className="badge">Example stock — preview</p>
      </div>
      <p className="kicker">Launch bay</p>
      <h2 id="swipe-title">Swipe for records</h2>

      {phase === "setup" ? (
        <div>
          <p className="swipe-lead">Pick a genre, a price band, or both. Every record is £10 or more.</p>
          <fieldset className="field">
            <legend>Genre</legend>
            <div className="chips">
              <button type="button" className="chip" aria-pressed={genre === "any"} onClick={() => setGenre("any")}>
                Any
              </button>
              {(genres.length ? genres : [...GENRES]).map((item) => (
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
                <button
                  key={item.id}
                  type="button"
                  className="chip"
                  aria-pressed={band === item.id}
                  onClick={() => setBand(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>
          <button type="button" className="primary deck-open" onClick={(event) => begin(event)}>
            Show the deck
          </button>
        </div>
      ) : null}

      {phase === "deck" && current ? (
        <div>
          <p className="deck-summary">
            {genreLabel(genre)} · {bandLabel} · {deck.length - index} left
          </p>
          <p className="deck-hint">Drag, use the buttons, or the arrow keys. Tap a card for details.</p>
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
                      ? `${product.artist}, ${product.title}. ${genreLabel(product.genre)}. ${product.grade}. ${formatPrice(product.pricePence)}. Example item. Left skips, right adds to cargo.`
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
                  <Sleeve id={product.id} eager={top} sizes="360px" alt="" />
                  {top ? (
                    <>
                      <p className="artist">{product.artist}</p>
                      <h3>{product.title}</h3>
                      <p className="meta">
                        <span>
                          {genreLabel(product.genre)} · {product.grade}
                        </span>
                        <span className="price">{formatPrice(product.pricePence)}</span>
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
              ? "No example records match that genre and price. Widen the band, or go back to the shelves."
              : "You can retune the genre and price, or look through the cargo hold."}
          </p>
          <div className="actions">
            <button type="button" className="primary" onClick={() => setPhase("setup")}>
              Change genre or price
            </button>
            <button type="button" className="quiet" onClick={() => navigate("/cargo")}>
              View cargo hold
            </button>
          </div>
        </div>
      ) : null}

      </div>
      {detail ? (
        <Dialog title={detail.title} onClose={() => setDetail(null)}>
          <p className="artist">{detail.artist}</p>
          <p>{detail.blurb}</p>
          <p>
            {detail.format} · {detail.grade} · {formatPrice(detail.pricePence)}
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
