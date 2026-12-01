function sleeveIndex(id: string): number {
  let n = 0;
  for (let i = 0; i < id.length; i += 1) n = (n + id.charCodeAt(i) * (i + 1)) % 8;
  return n;
}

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
    return (
      <img
        className="sleeve"
        src={photo}
        alt={alt}
        width={320}
        height={320}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={eager ? "high" : "auto"}
      />
    );
  }
  const base = import.meta.env.BASE_URL;
  const n = sleeveIndex(id);
  const small = `${base}sleeves/s${n}-320.webp`;
  const large = `${base}sleeves/s${n}-640.webp`;
  return (
    <img
      className="sleeve"
      src={eager ? small : large}
      srcSet={`${small} 320w, ${large} 640w`}
      sizes={sizes}
      width={320}
      height={320}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}
