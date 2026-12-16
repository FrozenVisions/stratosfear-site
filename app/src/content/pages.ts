import about from "./copy/about.md?raw";
import blog from "./copy/blog.md?raw";
import contact from "./copy/contact.md?raw";
import ebay from "./copy/ebay.md?raw";
import feedback from "./copy/feedback.md?raw";
import privacy from "./copy/privacy.md?raw";
import checkoutCancel from "./copy/checkout-cancel.md?raw";
import checkoutSuccess from "./copy/checkout-success.md?raw";
import returns from "./copy/returns.md?raw";
import shipping from "./copy/shipping.md?raw";
import shop from "./copy/shop.md?raw";
import terms from "./copy/terms.md?raw";
import { PUBLISHED_POSTS } from "../../../shared/posts.ts";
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
  page("terms", terms),
  page("privacy", privacy),
  page("returns", returns),
  page("checkout-success", checkoutSuccess),
  page("checkout-cancel", checkoutCancel),
];

const postMarkdown = import.meta.glob<string>("./copy/post-*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

function postBody(file: string): string {
  const body = postMarkdown[`./copy/${file}`] ?? postMarkdown[`./copy/${file}?raw`];
  if (typeof body !== "string") {
    throw new Error(`Missing markdown for ${file}. Found: ${Object.keys(postMarkdown).join(", ")}`);
  }
  return body;
}

export type PostCopy = {
  slug: string;
  title: string;
  description: string;
  body: string;
};

const ALL_POSTS: readonly PostCopy[] = PUBLISHED_POSTS.map((post) => ({
  slug: post.slug,
  title: post.title,
  description: post.description,
  body: postBody(post.file),
}));

export function publishedPosts(): PostCopy[] {
  return [...ALL_POSTS];
}

export function postBySlug(slug: string): PostCopy | undefined {
  return ALL_POSTS.find((post) => post.slug === slug);
}

export function infoById(id: string): InfoCopy | undefined {
  return INFO_PAGES.find((item) => item.id === id);
}
