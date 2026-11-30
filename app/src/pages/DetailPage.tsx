import { formatPrice, genreLabel } from "../../../shared/types.ts";
import { Pressing } from "../components/Pressing.tsx";
import { useCargo, useCatalog } from "../state.tsx";

export function DetailPage({ id }: { id: string }) {
  const { products } = useCatalog();
  const cargo = useCargo();
  const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <>
        <h1>Not on the shelf</h1>
        <p className="note">That example record is not in this preview.</p>
        <a className="quiet" href="#/browse">
          Back to the shelves
        </a>
      </>
    );
  }

  const held = cargo.ids.includes(product.id);
  const sold = product.status === "sold";

  return (
    <article className="detail">
      <Pressing product={product} drawn />
      <div className="detail-copy">
        <p className="kicker">Example stock · {genreLabel(product.genre)}</p>
        <p className="artist">{product.artist}</p>
        <h1>{product.title}</h1>
        <p className="lede">{product.blurb}</p>
        <dl className="specs">
          <dt>Format</dt>
          <dd>{product.format}</dd>
          <dt>Grade</dt>
          <dd>{product.grade}</dd>
          <dt>Catalogue</dt>
          <dd>{product.catalogNumber}</dd>
          <dt>Label</dt>
          <dd>{product.labelName}</dd>
          <dt>Status</dt>
          <dd>{sold ? "Sold" : "In stock"}</dd>
          <dt>Source</dt>
          <dd>{product.source === "example" ? "Example — not a real pressing" : product.source}</dd>
        </dl>
        <div className="buybar">
          <strong className="price" style={{ fontFamily: "var(--serif)", fontSize: "1.8rem", fontWeight: 500 }}>
            {formatPrice(product.pricePence)}
          </strong>
          {sold ? (
            <button type="button" className="primary" disabled>
              Sold
            </button>
          ) : held ? (
            <a className="primary" href="#/cargo">
              In cargo
            </a>
          ) : (
            <button type="button" className="primary" onClick={() => void cargo.add(product.id)}>
              Add to cargo
            </button>
          )}
        </div>
        <p className="note">{product.notes} Checkout is not open in this preview.</p>
      </div>
    </article>
  );
}
