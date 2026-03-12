import type { ProductResponse } from "./types.js";

/**
 * This project will use dummy json rather than creating databases
 * because my primary objective is to try out HTMX
 */

interface Params {
  skip?: number;
  limit?: number;
}

export async function getProducts(params: Params = {}): Promise<ProductResponse> {
  const { skip = 0, limit = 30 } = params;
  const res = await fetch(`https://dummyjson.com/products?limit=${encodeURIComponent(limit)}&skip=${encodeURIComponent(skip)}`)
  if (!res.ok) {
    throw new Error(res.statusText);
  }
  return await res.json();
}
