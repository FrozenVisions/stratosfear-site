import { navigate } from "../lib/route.ts";

const TABS = [
  ["shop", "Shop"],
  ["about", "About"],
  ["contact", "Contact"],
  ["feedback", "Feedback"],
  ["shipping", "Shipping"],
  ["blog", "Blog"],
  ["ebay", "eBay"],
  ["featured", "Featured"],
] as const;

export function SiteNav({ current }: { current: string }) {
  return (
    <nav className="site-nav" aria-label="Shop pages">
      {TABS.map(([id, label]) => (
        <button key={id} type="button" className={current === id ? "is-active" : ""} onClick={() => navigate(`/${id}`)}>
          {label}
        </button>
      ))}
    </nav>
  );
}
