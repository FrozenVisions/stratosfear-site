import { loadLiveCatalogue } from "../../shared/live-catalogue.ts";
import { createApp } from "./app.ts";
import { D1Store } from "./d1.ts";

export interface Env {
  DB: D1Database;
  ADMIN_TOKEN?: string;
  CHECKOUT_ENABLED?: string;
  STRIPE_SECRET_KEY?: string;
  STRIPE_WEBHOOK_SECRET?: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const store = new D1Store(env.DB);
    return createApp(store, loadLiveCatalogue).fetch(request, env);
  },
};
