/**
 * CJ Dropshipping API v2 client — SERVER SIDE ONLY.
 * Never import this in a client component. Never expose CJ_API_KEY,
 * access tokens, or supplier cost prices to the browser.
 *
 * Auth flow (per CJ docs):
 *   POST /authentication/getAccessToken { apiKey } -> { accessToken, accessTokenExpiryDate, refreshToken, refreshTokenExpiryDate }
 * The access token is then sent as the `CJ-Access-Token` header on every
 * subsequent request. Tokens are cached in-memory for the life of the
 * server process and refreshed proactively before they expire.
 */

const CJ_BASE = "https://developers.cjdropshipping.com/api2.0/v1";

interface CjTokenState {
  accessToken: string;
  expiresAt: number; // epoch ms
  refreshToken: string;
  refreshExpiresAt: number;
}

let tokenState: CjTokenState | null = null;
let inFlightAuth: Promise<CjTokenState> | null = null;

export class CJClient {
  private apiKey: string;

  constructor() {
    this.apiKey = process.env.CJ_API_KEY || "";
  }

  isConfigured() {
    return Boolean(this.apiKey);
  }

  /** Exchanges the long-lived apiKey for a short-lived access token. Cached + de-duplicated. */
  private async getAccessToken(): Promise<string> {
    if (!this.isConfigured()) {
      throw new Error("CJ integration is not configured (missing CJ_API_KEY)");
    }

    const now = Date.now();
    // 5 minute safety buffer before real expiry
    if (tokenState && tokenState.expiresAt - now > 5 * 60 * 1000) {
      return tokenState.accessToken;
    }

    if (inFlightAuth) {
      return (await inFlightAuth).accessToken;
    }

    inFlightAuth = this.authenticate();
    try {
      tokenState = await inFlightAuth;
      return tokenState.accessToken;
    } finally {
      inFlightAuth = null;
    }
  }

  private async authenticate(): Promise<CjTokenState> {
    const res = await fetch(`${CJ_BASE}/authentication/getAccessToken`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ apiKey: this.apiKey }),
    });

    if (!res.ok) {
      throw new Error(`CJ auth failed: ${res.status}`);
    }

    const json = await res.json();
    if (!json?.result || !json?.data?.accessToken) {
      throw new Error(`CJ auth rejected: ${json?.message ?? "unknown error"}`);
    }

    return {
      accessToken: json.data.accessToken,
      expiresAt: new Date(json.data.accessTokenExpiryDate).getTime(),
      refreshToken: json.data.refreshToken,
      refreshExpiresAt: new Date(json.data.refreshTokenExpiryDate).getTime(),
    };
  }

  private async request(path: string, options: RequestInit = {}) {
    const accessToken = await this.getAccessToken();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(`${CJ_BASE}${path}`, {
        ...options,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "CJ-Access-Token": accessToken,
          ...options.headers,
        },
      });

      if (res.status === 401) {
        // Token invalidated server-side — clear cache and let caller retry once.
        tokenState = null;
        throw new Error("CJ token expired mid-request");
      }

      if (!res.ok) {
        throw new Error(`CJ API error: ${res.status}`);
      }

      const json = await res.json();
      if (json?.result === false) {
        throw new Error(`CJ API rejected request: ${json?.message ?? "unknown error"}`);
      }

      return json;
    } finally {
      clearTimeout(timeout);
    }
  }

  /** Fetch a single product's full detail by CJ product id (pid). */
  async getProduct(pid: string) {
    const json = await this.request(`/product/query?pid=${encodeURIComponent(pid)}`);
    return json.data;
  }

  /** Search/list products with filters (category, keyword, price range, pagination). */
  async listProducts(params: {
    keyword?: string;
    categoryId?: string;
    page?: number;
    size?: number;
    minPrice?: number;
    maxPrice?: number;
  } = {}) {
    const qs = new URLSearchParams();
    if (params.keyword) qs.set("keyWord", params.keyword);
    if (params.categoryId) qs.set("categoryId", params.categoryId);
    qs.set("page", String(params.page ?? 1));
    qs.set("size", String(params.size ?? 20));
    if (params.minPrice != null) qs.set("minPrice", String(params.minPrice));
    if (params.maxPrice != null) qs.set("maxPrice", String(params.maxPrice));

    const json = await this.request(`/product/listV2?${qs.toString()}`);
    return json.data;
  }

  /** Fetch CJ's category tree, for mapping CJ categories to Evara categories. */
  async listCategories() {
    const json = await this.request(`/product/getCategory`);
    return json.data;
  }

  /** Query real-time inventory/variant stock for a product. */
  async getVariantStock(vid: string) {
    const json = await this.request(`/product/stock/queryByVid?vid=${encodeURIComponent(vid)}`);
    return json.data;
  }
}

export const cjClient = new CJClient();
