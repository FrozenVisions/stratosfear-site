import { navigate } from "../lib/route.ts";

export function SiteFooter() {
  return (
    <footer className="site-foot">
      <p>
        <button type="button" onClick={() => navigate("/terms")}>
          Terms
        </button>
        <button type="button" onClick={() => navigate("/privacy")}>
          Privacy
        </button>
        <button type="button" onClick={() => navigate("/returns")}>
          Returns
        </button>
      </p>
      <p className="social">
        <a href="https://www.tiktok.com/@wholelottavinylstore" target="_blank" rel="noreferrer">
          TikTok
        </a>
        <a href="https://www.instagram.com/wholelottavinylstore/" target="_blank" rel="noreferrer">
          Instagram
        </a>
      </p>
      <p>Chris Faulkes t/a WholelottaVinyl · Mansfield · Checkout on this site is coming soon</p>
    </footer>
  );
}
