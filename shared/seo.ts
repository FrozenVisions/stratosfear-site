import type { Product } from "./types.ts";

export const SITE_ORIGIN = "https://stratosfearrecords.com";

export const LEGAL_NAME = "Chris Faulkes t/a WholelottaVinyl";

export type PageMeta = { title: string; description: string; path: string };

export const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: "Vinyl Records UK | Stratosfear, Mansfield",
    description:
      "Used vinyl records for sale from Mansfield: LPs and 12 inch singles from £9.95, posted tracked across the East Midlands, the UK and worldwide.",
    path: "/",
  },
  shop: {
    title: "LP Records For Sale UK | Stratosfear Shop",
    description:
      "Used LP records for sale from £9.95, plus 12 inch singles, packed in Mansfield and posted to Nottingham, Derby, Leicester, Lincoln and beyond.",
    path: "/shop/",
  },
  about: {
    title: "About Stratosfear Records | Mansfield Vinyl",
    description:
      "Stratosfear Records is an online used vinyl shop in Mansfield, East Midlands, run by Chris Faulkes — the same stock as the eBay shop, from £9.95.",
    path: "/about/",
  },
  contact: {
    title: "Contact Stratosfear Records | Mansfield",
    description:
      "Email or call Stratosfear Records in Mansfield. We typically reply within one working day. Collect by appointment or have records posted tracked.",
    path: "/contact/",
  },
  feedback: {
    title: "Customer Feedback | Stratosfear Records",
    description:
      "Real buyer reviews for this Mansfield vinyl seller, quoted from WholeLottaVinyl reviews, plus a link to the eBay feedback profile.",
    path: "/feedback/",
  },
  shipping: {
    title: "Vinyl Shipping UK | Stratosfear Records",
    description:
      "UK vinyl postage from £2.70, free Mansfield collection, tracked post to the East Midlands and worldwide. Dispatch within one working day.",
    path: "/shipping/",
  },
  blog: {
    title: "Vinyl Blog UK | Stratosfear Records",
    description:
      "Short guides to used vinyl for sale from Mansfield: what is in the crate, what to check before you buy, and records posted across the East Midlands.",
    path: "/blog/",
  },
  ebay: {
    title: "Also On eBay | Stratosfear Records",
    description:
      "The same used vinyl is listed in the wholelottavinyl eBay shop. Buy here or on eBay; both are packed by Chris Faulkes in Mansfield.",
    path: "/ebay/",
  },
  terms: {
    title: "Terms of Sale | Stratosfear Records",
    description:
      "Terms for Stratosfear Records, Chris Faulkes t/a WholelottaVinyl. eBay prices, eBay postage, 60-day returns and the statutory 14-day right to cancel.",
    path: "/terms/",
  },
  privacy: {
    title: "Privacy | Stratosfear Records",
    description:
      "How Stratosfear Records handles your details. Chris Faulkes t/a WholelottaVinyl, Mansfield. No customer account on this site yet.",
    path: "/privacy/",
  },
  returns: {
    title: "Returns | Stratosfear Records",
    description:
      "60 days to return a record with a prepaid UK label, plus the statutory 14-day right to cancel. Packed in Mansfield.",
    path: "/returns/",
  },
  "checkout-success": {
    title: "Payment received | Stratosfear Records",
    description: "Stripe has taken the payment. We pack the records in Mansfield.",
    path: "/checkout/success/",
  },
  "checkout-cancel": {
    title: "Checkout cancelled | Stratosfear Records",
    description: "No payment was taken. Your basket is still here.",
    path: "/checkout/cancel/",
  },
};

export const PUBLIC_PAGES = ["shop", "about", "contact", "feedback", "shipping", "blog", "ebay", "terms", "privacy", "returns"] as const;

export function absoluteUrl(path: string): string {
  if (path === "/") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function organizationJsonLd(): unknown {
  const site = SITE_ORIGIN;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "OnlineStore", "LocalBusiness", "MusicStore", "RecordStore"],
        "@id": `${site}/#organization`,
        name: "Stratosfear Records",
        legalName: LEGAL_NAME,
        url: `${site}/`,
        logo: absoluteUrl("/img/logo.webp"),
        image: absoluteUrl("/img/og.jpg"),
        email: "chris@wholelottavinyl.co.uk",
        telephone: "+447517214483",
        address: {
          "@type": "PostalAddress",
          streetAddress: "33 Lichfield Lane",
          addressLocality: "Mansfield",
          addressRegion: "Nottinghamshire",
          postalCode: "NG18 4RB",
          addressCountry: "GB",
        },
        areaServed: ["Mansfield", "Nottingham", "Derby", "Leicester", "Lincoln", "East Midlands", "United Kingdom"],
        currenciesAccepted: "GBP",
        sameAs: [
          "https://www.ebay.co.uk/str/wholelottavinyl",
          "https://www.ebay.co.uk/fdbk/feedback_profile/wholelottavinyl",
          "https://www.tiktok.com/@wholelottavinylstore",
          "https://www.instagram.com/wholelottavinylstore/",
          "https://www.wholelottavinyl.com/",
        ],
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          applicableCountry: "GB",
          returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
          merchantReturnDays: 60,
          returnMethod: "https://schema.org/ReturnByMail",
          returnFees: "https://schema.org/FreeReturn",
          merchantReturnLink: `${site}/returns/`,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        url: `${site}/`,
        name: "Stratosfear Records",
        publisher: { "@id": `${site}/#organization` },
        potentialAction: {
          "@type": "SearchAction",
          target: `${site}/shop/?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

function pounds(pence: number): string {
  return (pence / 100).toFixed(2);
}

export function productJsonLd(product: Product): unknown {
  const url = absoluteUrl(`/record/${product.id}/`);
  const auction = product.listingType === "auction";
  const offer: Record<string, unknown> = {
    "@type": "Offer",
    url: product.buyUrl || url,
    priceCurrency: "GBP",
    price: pounds(product.pricePence),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/UsedCondition",
    seller: { "@id": `${SITE_ORIGIN}/#organization` },
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingDestination: { "@type": "DefinedRegion", addressCountry: "GB" },
      shippingSettingsLink: absoluteUrl("/shipping/"),
    },
  };
  if (auction) offer.description = "Current bid on eBay. Bidding stays on eBay.";
  const album: Record<string, unknown> = {
    "@type": "MusicAlbum",
    "@id": `${url}#album`,
    name: product.title,
    byArtist: { "@type": "MusicGroup", name: product.artist || "Unknown artist" },
  };
  if (product.catalogNumber || product.year) {
    album.albumRelease = {
      "@type": "MusicRelease",
      name: product.title,
      musicReleaseFormat: "https://schema.org/VinylFormat",
      ...(product.catalogNumber ? { catalogNumber: product.catalogNumber } : {}),
      ...(product.year ? { datePublished: String(product.year) } : {}),
    };
  }
  const node: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: [product.artist, product.title, product.format, product.grade].filter(Boolean).join(" "),
    sku: product.id,
    url,
    description: `Used ${product.format || "record"} by ${product.artist}: ${product.title}. Grade ${product.grade}. Catalogue ${product.catalogNumber || "n/a"}. ${auction ? "Current bid" : "Price"} £${pounds(product.pricePence)} from the eBay active list. Packed in Mansfield.`,
    brand: { "@type": "Organization", name: "Stratosfear Records" },
    category: "Used vinyl records",
    material: "Vinyl",
    offers: offer,
    isRelatedTo: album,
  };
  const photos = product.photos.filter((item) => item.startsWith("https://i.ebayimg.com/"));
  if (photos.length) node.image = photos;
  return node;
}

export function articleJsonLd(article: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
}): unknown {
  const url = absoluteUrl(article.path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    mainEntityOfPage: url,
    image: [absoluteUrl("/img/og.jpg")],
    author: { "@type": "Person", name: "Chris Faulkes" },
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_ORIGIN}/#organization`,
      name: "Stratosfear Records",
      logo: { "@type": "ImageObject", url: absoluteUrl("/img/logo.webp") },
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): unknown {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function sitemapXml(
  paths: readonly string[],
  lastmodByPath: Readonly<Record<string, string>> = {},
): string {
  const urls = paths
    .map((path) => {
      const lastmod = lastmodByPath[path];
      const mod = lastmod ? `<lastmod>${lastmod}</lastmod>` : "";
      return `  <url><loc>${absoluteUrl(path)}</loc>${mod}</url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}
