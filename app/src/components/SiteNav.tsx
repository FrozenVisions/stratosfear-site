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

function Tabs({ current, onPick }: { current: string; onPick?: () => void }) {
  return (
    <>
      {TABS.map(([id, label]) => (
        <button
          key={id}
          type="button"
          className={current === id ? "is-active" : ""}
          onClick={() => {
            navigate(`/${id}`);
            onPick?.();
          }}
        >
          {label}
        </button>
      ))}
    </>
  );
}

export function SiteNav({ current, menuOpen, onClose }: { current: string; menuOpen: boolean; onClose: () => void }) {
  return (
    <>
      <nav className="site-nav" aria-label="Shop pages">
        <Tabs current={current} />
      </nav>
      {menuOpen ? (
        <div className="nav-layer">
          <button type="button" className="nav-back" aria-label="Close menu" onClick={onClose} />
          <nav className="nav-drawer" aria-label="Shop pages">
            <Tabs current={current} onPick={onClose} />
          </nav>
        </div>
      ) : null}
    </>
  );
}
