/**
 * CJ Dropshipping client — SERVER SIDE ONLY.
 * Never call from browser. Never expose keys or cost prices.
 */

const CJ_BASE = "https://developers.cjdropshipping.com/api2.0/v1";

export class CJClient {
  private apiKey: string;
  private apiSecret: string;

  constructor() {
    this.apiKey = process.env.CJ_API_KEY || "";
    this.apiSecret = process.env.CJ_API_SECRET || "";
  }

  isConfigured() {
    return Boolean(this.apiKey && this.apiSecret);
  }

  private async request(path: string, options: RequestInit = {}) {
    if (!this.isConfigured()) {
      throw new Error("CJ integration is not configured");
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(`${CJ_BASE}${path}`, {
        ...options,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          "CJ-Access-Token": this.apiKey,
          ...options.headers,
        },
      });

      if (!res.ok) {
        throw new Error(`CJ API error: ${res.status}`);
      }

      return res.json();
    } finally {
      clearTimeout(timeout);
    }
  }

  // Placeholder methods — implement against real CJ endpoints when keys are available
  async getProduct(pid: string) {
    return this.request(`/product/query?pid=${pid}`);
  }
}

export const cjClient = new CJClient();
