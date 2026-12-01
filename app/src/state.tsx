import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { productById } from "../../shared/catalog.ts";
import { MIN_PRICE_PENCE, isUuid, type Product } from "../../shared/types.ts";

const API = (import.meta.env.VITE_API_BASE || "").trim().replace(/\/$/, "");
const SESSION_KEY = "stratosfear-session";
const CARGO_KEY = "stratosfear-cargo-v2";

function sessionId(): string {
  try {
    const existing = localStorage.getItem(SESSION_KEY);
    if (existing && isUuid(existing)) return existing;
    const id = crypto.randomUUID();
    localStorage.setItem(SESSION_KEY, id);
    return id;
  } catch {
    return "6b9f1c2e-8a4d-4e1b-9c3a-1d2e3f4a5b6c";
  }
}

function readCargo(): string[] {
  try {
    const raw = JSON.parse(localStorage.getItem(CARGO_KEY) || "[]") as unknown;
    return Array.isArray(raw) ? raw.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function writeCargo(ids: string[]): void {
  try {
    localStorage.setItem(CARGO_KEY, JSON.stringify(ids));
  } catch {
    /* private mode */
  }
}

async function request(path: string, init?: RequestInit): Promise<unknown> {
  if (!API) throw new Error("API is not configured");
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      accept: "application/json",
      ...(init?.body ? { "content-type": "application/json" } : {}),
      ...init?.headers,
    },
  });
  const body = (await response.json().catch(() => ({}))) as { error?: string };
  if (!response.ok) {
    const error = new Error(body.error || response.statusText) as Error & { status: number };
    error.status = response.status;
    throw error;
  }
  return body;
}

type CatalogValue = {
  products: Product[];
  source: "stock" | "api";
  ready: boolean;
};

const CatalogContext = createContext<CatalogValue>({
  products: [],
  source: "stock",
  ready: false,
});

function pricedStock(list: Product[]): Product[] {
  return list.filter((product) => product.pricePence >= MIN_PRICE_PENCE && product.example !== true);
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [source, setSource] = useState<"stock" | "api">("stock");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancel = false;
    const stock = fetch(`${import.meta.env.BASE_URL}stock.json`)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<Product[]>;
      })
      .then((list) => {
        if (!cancel && Array.isArray(list)) setProducts(pricedStock(list));
      });
    const live = API
      ? request("/api/products")
          .then((body) => {
            const list = (body as { products?: Product[] }).products;
            if (!cancel && Array.isArray(list) && list.length) {
              setProducts(pricedStock(list));
              setSource("api");
            }
          })
          .catch(() => {
            /* The published shelves stay on the stock snapshot. */
          })
      : Promise.resolve();
    Promise.allSettled([stock, live]).finally(() => {
      if (!cancel) setReady(true);
    });
    return () => {
      cancel = true;
    };
  }, []);

  const value = useMemo(() => ({ products, source, ready }), [products, source, ready]);
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogValue {
  return useContext(CatalogContext);
}

type AddResult = "added" | "duplicate" | "sold" | "missing";

type CargoValue = {
  ids: string[];
  records: Product[];
  totalPence: number;
  add: (id: string) => Promise<AddResult>;
  remove: (id: string) => Promise<void>;
  message: string | null;
};

const CargoContext = createContext<CargoValue | null>(null);

export function CargoProvider({ children }: { children: ReactNode }) {
  const { products, ready } = useCatalog();
  const [ids, setIds] = useState<string[]>(readCargo);
  const idsRef = useRef(ids);
  idsRef.current = ids;
  const [message, setMessage] = useState<string | null>(null);

  function note(text: string) {
    setMessage(text);
    window.setTimeout(() => setMessage((current) => (current === text ? null : current)), 2600);
  }

  useEffect(() => {
    if (!API) return;
    let cancel = false;
    const sid = sessionId();
    request(`/api/cargo?sessionId=${sid}`)
      .then(async (body) => {
        const remote = (body as { productIds?: string[] }).productIds ?? [];
        if (cancel) return;
        const local = readCargo();
        const merged = [...remote];
        for (const id of local) if (!merged.includes(id)) merged.push(id);
        idsRef.current = merged;
        setIds(merged);
        writeCargo(merged);
        for (const id of merged) {
          if (!remote.includes(id)) {
            await request("/api/cargo", {
              method: "POST",
              body: JSON.stringify({ sessionId: sid, productId: id }),
            }).catch(() => undefined);
          }
        }
      })
      .catch(() => undefined);
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const known = new Set(products.map((product) => product.id));
    setIds((current) => {
      const next = current.filter((id) => known.has(id));
      if (next.length === current.length) return current;
      idsRef.current = next;
      writeCargo(next);
      return next;
    });
  }, [products, ready]);

  const records = ids.map((id) => productById(products, id)).filter((item): item is Product => Boolean(item));
  const totalPence = records.reduce((sum, product) => sum + product.pricePence, 0);

  async function add(id: string): Promise<AddResult> {
    const product = productById(products, id);
    if (!product) return "missing";
    if (product.status !== "in_stock") {
      note(`${product.title} is already marked sold.`);
      return "sold";
    }
    const current = idsRef.current;
    if (current.includes(id)) {
      note(`${product.title} is already in the cargo hold.`);
      return "duplicate";
    }
    const next = [...current, id];
    idsRef.current = next;
    setIds(next);
    writeCargo(next);
    note(`Added ${product.title} to cargo.`);
    if (!API) return "added";
    try {
      await request("/api/cargo", {
        method: "POST",
        body: JSON.stringify({ sessionId: sessionId(), productId: id }),
      });
    } catch (error) {
      const status = (error as { status?: number }).status;
      if (status === 404 || status === 409) {
        const rolled = idsRef.current.filter((item) => item !== id);
        idsRef.current = rolled;
        setIds(rolled);
        writeCargo(rolled);
        note(status === 409 ? `${product.title} is already marked sold.` : "That record is no longer listed.");
        return status === 409 ? "sold" : "missing";
      }
    }
    return "added";
  }

  async function remove(id: string): Promise<void> {
    const next = idsRef.current.filter((item) => item !== id);
    idsRef.current = next;
    setIds(next);
    writeCargo(next);
    if (!API) return;
    try {
      await request("/api/cargo", {
        method: "DELETE",
        body: JSON.stringify({ sessionId: sessionId(), productId: id }),
      });
    } catch {
      /* local cargo still updated */
    }
  }

  const value: CargoValue = { ids, records, totalPence, add, remove, message };

  return (
    <CargoContext.Provider value={value}>
      {children}
      {message ? (
        <p className="toast" role="status">
          {message}
        </p>
      ) : null}
    </CargoContext.Provider>
  );
}

export function useCargo(): CargoValue {
  const value = useContext(CargoContext);
  if (!value) throw new Error("Cargo is only available inside the shop");
  return value;
}
