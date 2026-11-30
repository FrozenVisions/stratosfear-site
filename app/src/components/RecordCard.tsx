import { formatPrice, genreLabel, type Product } from "../../../shared/types.ts";
import { Pressing } from "./Pressing.tsx";

export function RecordCard({ product }: { product: Product }) {
  return (
    <article className="card">
      <a className="card-link" href={`#/record/${product.id}`}>
        <Pressing product={product} />
        <p className="fine">
          {genreLabel(product.genre)} · {product.format}
        </p>
        <h3>{product.title}</h3>
        <p className="artist">{product.artist}</p>
        <p className="meta">
          <span>{product.grade}</span>
          <span className="price">{formatPrice(product.pricePence)}</span>
        </p>
      </a>
    </article>
  );
}
