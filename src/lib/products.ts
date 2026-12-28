import { cacheLife, io } from "next/cache";

export type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
  rating: { rate: number; count: number };
};

const PRODUCTS_URL = "https://fakestoreapi.com/products";
const TIMEOUT_MS = 10_000;

/**
 * Every product in the catalogue, each with a unique id.
 * Throws if the catalogue can't be loaded.
 */
export async function getProducts(): Promise<Product[]> {
  // Wait for a real request, so an API outage can't fail `next build`.
  await io();
  return fetchCatalogue();
}

async function fetchCatalogue(): Promise<Product[]> {
  "use cache";
  cacheLife("hours");

  const response = await fetch(PRODUCTS_URL, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) {
    throw new Error(`Product request failed with status ${response.status}`);
  }
  return response.json();
}
