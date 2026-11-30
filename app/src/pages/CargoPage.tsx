import { useState } from "react";
import { formatPrice } from "../../../shared/types.ts";
import { Dialog } from "../components/Dialog.tsx";
import { coverUrl } from "../lib/cover.ts";
import { useCargo } from "../state.tsx";

export function CargoPage() {
  const cargo = useCargo();
  const [checkout, setCheckout] = useState(false);

  return (
    <>
      <p className="kicker">Held for you · preview</p>
      <h1>Cargo hold</h1>
      {cargo.records.length === 0 ? (
        <p className="note">
          The hold is empty. Choose a record from the shelves, or swipe through a price band.
        </p>
      ) : (
        <ul className="cargo-list">
          {cargo.records.map((product) => (
            <li key={product.id} className="cargo-line">
              <img src={coverUrl(product, 200)} alt="" width={84} height={84} />
              <div>
                <p className="artist">{product.artist}</p>
                <h3>
                  <a href={`#/record/${product.id}`}>{product.title}</a>
                </h3>
                <p className="fine">
                  {product.format} · {product.grade}
                </p>
              </div>
              <div>
                <p className="price">{formatPrice(product.pricePence)}</p>
                <button type="button" className="quiet" onClick={() => void cargo.remove(product.id)}>
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="totals">
        <div>
          <p className="fine">Postage is added when checkout opens. The shop is in Mansfield.</p>
          <strong>{formatPrice(cargo.totalPence)}</strong>
        </div>
        <button type="button" className="primary" onClick={() => setCheckout(true)} disabled={cargo.records.length === 0}>
          Checkout
        </button>
      </div>
      {checkout ? (
        <Dialog title="Checkout is coming soon" onClose={() => setCheckout(false)}>
          <p>
            This preview does not take payment. The records in the hold are examples, not stock you can buy.
            When the shop opens, a real checkout can sit on this same cargo.
          </p>
          <div className="actions">
            <button type="button" className="primary" onClick={() => setCheckout(false)}>
              Close
            </button>
          </div>
        </Dialog>
      ) : null}
    </>
  );
}
