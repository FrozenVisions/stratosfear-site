import { genreLabel, GENRES } from "../../../shared/types.ts";
import { RecordCard } from "../components/RecordCard.tsx";
import { useCatalog } from "../state.tsx";

export function HomePage() {
  const { products } = useCatalog();
  const featured =
    products.find((product) => product.id === "sf-ex-03" && product.status === "in_stock") ??
    products.find((product) => product.status === "in_stock") ??
    products[0];
  const shelf = products.filter((product) => product.id !== featured?.id).slice(0, 4);

  return (
    <>
      <section className="hero">
        <div>
          <p className="kicker">Mansfield · Records only · Preview</p>
          <h1>Vinyl, kept carefully.</h1>
          <p className="lede">
            Stratosfear Records is Chris Faulkes’s shop in Mansfield: records, and nothing else. This preview
            carries example stock only. Nothing here can be bought yet.
          </p>
          <div className="actions">
            <a className="primary" href="#/browse">
              Browse the shelves
            </a>
            <a className="quiet" href="#/swipe">
              Swipe for records
            </a>
          </div>
        </div>
        {featured ? (
          <div className="hero-stage">
            <RecordCard product={featured} />
          </div>
        ) : null}
      </section>

      <section className="section" aria-labelledby="genres-title">
        <div className="section-head">
          <h2 id="genres-title">Constellations</h2>
        </div>
        <div className="genre-row">
          {GENRES.map((genre) => (
            <a key={genre} href={`#/browse?genre=${encodeURIComponent(genre)}`}>
              {genreLabel(genre)}
            </a>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="shelf-title">
        <div className="section-head">
          <h2 id="shelf-title">On the shelf</h2>
          <a href="#/browse">All example stock</a>
        </div>
        <div className="shelf">
          {shelf.map((product) => (
            <RecordCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}
