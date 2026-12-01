import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { productById } from "../../shared/catalog.ts";
import { ebayActiveToProducts, type EbayActiveRow } from "../../shared/ebay-stock.ts";
import type { Product } from "../../shared/types.ts";

const API = (import.meta.env.VITE_API_BASE || "").trim().replace(/\/$/, "");
const CARGO_KEY = "stratosfear-cargo-v2";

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

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [sold, setSold] = useState<ReadonlySet<string>>(new Set());
  const source = "stock" as const;
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!API) return;
    let cancel = false;
    fetch(`${API}/api/sold`, { headers: { accept: "application/json" } })
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { ids?: unknown } | null) => {
        if (cancel || !body || !Array.isArray(body.ids)) return;
        setSold(new Set(body.ids.filter((id): id is string => typeof id === "string")));
      })
      .catch(() => undefined);
    return () => {
      cancel = true;
    };
  }, []);

  useEffect(() => {
    let cancel = false;
    fetch(`${import.meta.env.BASE_URL}ebay-active.json`)
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<EbayActiveRow[]>;
      })
      .then((list) => {
        if (!cancel && Array.isArray(list)) setProducts(ebayActiveToProducts(list));
      })
      .catch(() => {
        /* Leave the shelves empty rather than invent records. */
      })
      .finally(() => {
        if (!cancel) setReady(true);
      });
    return () => {
      cancel = true;
    };
  }, []);

  const shelf = useMemo(
    () => products.map((product) => (sold.has(product.id) ? { ...product, status: "sold" as const } : product)),
    [products, sold],
  );
  const value = useMemo(() => ({ products: shelf, source, ready }), [shelf, source, ready]);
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
      note(`${product.title} is already in the basket.`);
      return "duplicate";
    }
    const next = [...current, id];
    idsRef.current = next;
    setIds(next);
    writeCargo(next);
    note(`Added ${product.title} to the basket.`);
    return "added";
  }

  async function remove(id: string): Promise<void> {
    const next = idsRef.current.filter((item) => item !== id);
    idsRef.current = next;
    setIds(next);
    writeCargo(next);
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
