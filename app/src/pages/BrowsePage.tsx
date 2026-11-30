import { useMemo } from "react";
import { filterProducts, formatPrice, GENRES, genreLabel, PRICE_BANDS } from "../../../shared/types.ts";
import { RecordCard } from "../components/RecordCard.tsx";
import { browseHash, navigate, type Route } from "../lib/route.ts";
import { useCatalog } from "../state.tsx";

export function BrowsePage({ route }: { route: Extract<Route, { name: "browse" }> }) {
  const { products, source } = useCatalog();
  const shown = useMemo(
    () => filterProducts(products, { genre: route.genre, band: route.band, q: route.q }),
    [products, route.genre, route.band, route.q],
  );

  function update(next: Partial<Pick<typeof route, "genre" | "band" | "q">>) {
    navigate(browseHash(next.genre ?? route.genre, next.band ?? route.band, next.q ?? route.q));
  }

  return (
    <>
      <p className="kicker">Example stock{source === "api" ? " · live catalogue" : ""}</p>
      <h1>The shelves</h1>
      <div className="filters">
        <label className="sr-only" htmlFor="search">
          Search artist or title
        </label>
        <input
          id="search"
          className="search"
          type="search"
          placeholder="Search artist or title"
          value={route.q}
          enterKeyHint="search"
          onChange={(event) => update({ q: event.target.value })}
        />
        <div className="chips" role="group" aria-label="Genre">
          <button type="button" className="chip" aria-pressed={route.genre === "all"} onClick={() => update({ genre: "all" })}>
            All
          </button>
          {GENRES.map((genre) => (
            <button
              key={genre}
              type="button"
              className="chip"
              aria-pressed={route.genre === genre}
              onClick={() => update({ genre })}
            >
              {genreLabel(genre)}
            </button>
          ))}
        </div>
        <div className="chips" role="group" aria-label="Price">
          {PRICE_BANDS.map((band) => (
            <button
              key={band.id}
              type="button"
              className="chip"
              aria-pressed={route.band === band.id}
              onClick={() => update({ band: band.id })}
            >
              {band.label}
            </button>
          ))}
        </div>
      </div>
      <p className="results" aria-live="polite">
        {shown.length} {shown.length === 1 ? "record" : "records"}
        {shown.length ? ` · from ${formatPrice(Math.min(...shown.map((product) => product.pricePence)))}` : ""}
      </p>
      {shown.length === 0 ? (
        <p className="note">Nothing in that corner of the shop. Try another genre or price.</p>
      ) : (
        <div className="grid">
          {shown.map((product) => (
            <RecordCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}
