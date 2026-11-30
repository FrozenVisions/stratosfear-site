import type { Product } from "../../shared/types.ts";
import { coverUrl } from "../lib/cover.ts";

export function Pressing({ product, drawn = false }: { product: Product; drawn?: boolean }) {
  const src = coverUrl(product, drawn ? 800 : 640);
  return (
    <div className={drawn ? "pressing is-drawn" : "pressing"}>
      <div className="disc" aria-hidden="true">
        <span className="shine" />
        <span className="label" style={{ background: product.cover.a }}>
          {product.cover.monogram}
        </span>
      </div>
      <div className="jacket">
        <img src={src} alt="" />
        <span className="spine" />
        <span className="example-flag">Example</span>
        {product.status === "sold" ? <span className="sold-flag">Sold</span> : null}
      </div>
    </div>
  );
}
