import { useEffect } from "react";
import { buyLabel, filterProducts, priceLine } from "../../../shared/types.ts";
import { PAGE_META } from "../../../shared/seo.ts";
import { renderMarkdown } from "../../../shared/markdown.ts";
import { infoById } from "../content/pages.ts";
import { Sleeve } from "../components/Sleeve.tsx";
import { SiteFooter } from "../components/SiteFooter.tsx";
import { useCatalog } from "../state.tsx";

export function FeaturedPage() {
  const { products, ready } = useCatalog();
  const copy = infoById("featured");
  const picks = filterProducts(products, { sort: "popular" }).slice(0, 8);
  useEffect(() => {
    document.title = PAGE_META.featured?.title ?? "Featured";
    document.querySelector('meta[name="description"]')?.setAttribute("content", PAGE_META.featured?.description ?? "");
  }, []);
  return (
    <main className="prose-page" id="content">
      {copy ? <article className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(copy.body) }} /> : null}
      {!ready ? <p className="no-results">Opening the shelves…</p> : null}
      <div className="orbit" aria-label="Featured records">
        {picks.map((product) => (
          <article key={product.id} className="planet">
            <Sleeve id={product.id} photo={product.photos[0]} alt="" />
            <p className="artist">{product.artist}</p>
            <p className="title">{product.title}</p>
            <p>
              {product.grade}
              {product.catalogNumber ? ` · ${product.catalogNumber}` : ""}
            </p>
            <p className="price">
              {priceLine(product)}
              {product.listingType === "auction" ? " · Auction" : ""}
            </p>
            {product.buyUrl ? (
              <a className="btn-primary" href={product.buyUrl} target="_blank" rel="noreferrer">
                {buyLabel(product.listingType)}
              </a>
            ) : null}
          </article>
        ))}
      </div>
      <SiteFooter />
    </main>
  );
}
