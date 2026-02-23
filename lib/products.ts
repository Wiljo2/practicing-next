// Mock data for SSG example (no API needed)
export type Product = {
  id: number;
  name: string;
  price: number;
};

export const products: Product[] = [
  { id: 1, name: "Keyboard", price: 49 },
  { id: 2, name: "Mouse", price: 29 },
  { id: 3, name: "Monitor", price: 199 },
];

export function getProducts(): Product[] {
  return products;
}

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}
