import { useState } from "react";
import { quoteBasket } from "../../../shared/basket.ts";
import { combinedPostage, type PostageService } from "../../../shared/postage.ts";
import { formatPrice, type Product } from "../../../shared/types.ts";

const API = (import.meta.env.VITE_API_BASE || "").trim().replace(/\/$/, "");

const CHOICES: { id: PostageService; label: string }[] = [
  { id: "uk-door", label: "InPost store to door" },
  { id: "uk-locker", label: "InPost locker" },
  { id: "uk-tracked", label: "Royal Mail Tracked 24" },
  { id: "collect", label: "Collect in Mansfield" },
  { id: "europe", label: "Europe" },
  { id: "americas", label: "Americas" },
  { id: "australia", label: "Australia" },
];

export function BasketPanel({ records }: { records: Product[] }) {
  const [service, setService] = useState<PostageService>("uk-door");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const payable = records.filter((product) => product.status === "in_stock");
  const sold = records.filter((product) => product.status !== "in_stock");
  const formats = payable.map((product) => product.format);
  const quote = quoteBasket(payable, service, code);

  async function checkout() {
    setError("");
    if (!API) {
      setError("Checkout is not configured on this build.");
      return;
    }
    if (!payable.length) {
      setError("Remove the sold copy before checkout.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch(`${API}/api/checkout`, {
        method: "POST",
        headers: { accept: "application/json", "content-type": "application/json" },
        body: JSON.stringify({ ids: payable.map((product) => product.id), service, code }),
      });
      const body = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!response.ok || !body.url) {
        setError(body.error || "Checkout did not open.");
        return;
      }
      window.location.assign(body.url);
    } catch {
      setError("Checkout did not open. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="basket-pay">
      <fieldset className="postage-choices">
        <legend>Postage</legend>
        {CHOICES.map((choice) => {
          const price = combinedPostage(formats, choice.id);
          return (
            <label key={choice.id}>
              <span>
                <input
                  type="radio"
                  name="postage"
                  checked={service === choice.id}
                  onChange={() => setService(choice.id)}
                />
                {choice.label}
              </span>
              <span>{payable.length ? formatPrice(price.pence) : "—"}</span>
            </label>
          );
        })}
      </fieldset>
      <label className="basket-code">
        Discount code
        <input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          placeholder="Optional"
        />
      </label>
      <p className="basket-lines">
        <span>Records {formatPrice(quote.recordsPence)}</span>
        {quote.discountPence > 0 ? <span>SR10 −{formatPrice(quote.discountPence)}</span> : null}
        <span>Postage {formatPrice(quote.postagePence)}</span>
      </p>
      <p className="total">
        Total <span>{formatPrice(quote.totalPence)}</span>
      </p>
      {sold.length ? <p className="checkout-error">A copy in the basket has sold. Remove it before paying.</p> : null}
      {error ? <p className="checkout-error">{error}</p> : null}
      <button type="button" className="btn-primary" disabled={busy || payable.length === 0 || sold.length > 0} onClick={() => void checkout()}>
        {busy ? "Opening checkout…" : "Checkout"}
      </button>
    </div>
  );
}
