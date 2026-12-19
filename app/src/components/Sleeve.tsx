import { cardPhoto, ebaySrcSet } from "../../../shared/images.ts";

export function Sleeve({
  id,
  photo,
  eager = false,
  sizes = "(max-width: 700px) 46vw, 200px",
  alt = "",
}: {
  id: string;
  photo?: string;
  eager?: boolean;
  sizes?: string;
  alt?: string;
}) {
  if (photo) {
    const src = cardPhoto(photo);
    const srcSet = ebaySrcSet(photo);
    return (
      <img
        className="sleeve"
        data-id={id}
        src={src}
        srcSet={srcSet}
        alt={alt}
        width={320}
        height={320}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : "auto"}
      />
    );
  }
  return (
    <span className="sleeve sleeve-missing" data-id={id} role="img" aria-label={alt || "Photo on eBay"}>
      Photo on eBay
    </span>
  );
}
