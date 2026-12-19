const EBAY_SIZE = /\/s-l\d+\.(jpg|jpeg|webp)$/i;

export function isEbayPhoto(url: string): boolean {
  return url.startsWith("https://i.ebayimg.com/");
}

/** Rewrite an eBay photo URL to a listed size. Other URLs are returned unchanged. */
export function ebayPhoto(url: string, size: 140 | 500 | 800 | 1600): string {
  if (!isEbayPhoto(url) || !EBAY_SIZE.test(url)) return url;
  return url.replace(EBAY_SIZE, `/s-l${size}.jpg`);
}

export function ebaySrcSet(url: string, sizes: readonly (140 | 500 | 800 | 1600)[] = [500, 800, 1600]): string | undefined {
  if (!isEbayPhoto(url) || !EBAY_SIZE.test(url)) return undefined;
  return sizes.map((size) => `${ebayPhoto(url, size)} ${size}w`).join(", ");
}

export function cardPhoto(url: string): string {
  return ebayPhoto(url, 500);
}
