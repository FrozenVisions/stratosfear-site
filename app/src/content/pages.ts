import about from "./copy/about.md?raw";
import blog from "./copy/blog.md?raw";
import contact from "./copy/contact.md?raw";
import ebay from "./copy/ebay.md?raw";
import featured from "./copy/featured.md?raw";
import feedback from "./copy/feedback.md?raw";
import post1 from "./copy/post-1.md?raw";
import privacy from "./copy/privacy.md?raw";
import checkoutCancel from "./copy/checkout-cancel.md?raw";
import checkoutSuccess from "./copy/checkout-success.md?raw";
import returns from "./copy/returns.md?raw";
import shipping from "./copy/shipping.md?raw";
import shop from "./copy/shop.md?raw";
import terms from "./copy/terms.md?raw";
import { PAGE_META } from "../../../shared/seo.ts";

export type InfoCopy = {
  id: string;
  title: string;
  description: string;
  path: string;
  body: string;
};

function page(id: keyof typeof PAGE_META, body: string): InfoCopy {
  const meta = PAGE_META[id];
  if (!meta) throw new Error(id);
  return { id, title: meta.title, description: meta.description, path: meta.path, body };
}

export const INFO_PAGES: readonly InfoCopy[] = [
  page("shop", shop),
  page("about", about),
  page("contact", contact),
  page("feedback", feedback),
  page("shipping", shipping),
  page("blog", blog),
  page("ebay", ebay),
  page("featured", featured),
  page("terms", terms),
  page("privacy", privacy),
  page("returns", returns),
  page("checkout-success", checkoutSuccess),
  page("checkout-cancel", checkoutCancel),
];

export const DRAFT_POST = {
  slug: "electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching",
  title: "Electronic Vinyl UK | Tangerine Dream & Kraftwerk",
  description:
    "Used electronic vinyl from Mansfield: Tangerine Dream, Kraftwerk and Göttsching, checked on the 30 Nov 2026 eBay list, posted across the East Midlands.",
  draft: true,
  body: post1,
};

export function infoById(id: string): InfoCopy | undefined {
  return INFO_PAGES.find((item) => item.id === id);
}

/** Drafts stay out of the index, the nav and the sitemap. */
export function publishedPosts(): { slug: string; title: string; description: string; body: string }[] {
  return DRAFT_POST.draft ? [] : [{ slug: DRAFT_POST.slug, title: DRAFT_POST.title, description: DRAFT_POST.description, body: DRAFT_POST.body }];
}
