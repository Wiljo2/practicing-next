import Link from "next/link";
import { getProducts } from "@/lib/products";

// This page is SSG: Next.js runs it once at BUILD time (pnpm build).
// The HTML is saved and reused for every visitor until you rebuild.

export default function Products() {
  const products = getProducts();
  const builtAt = new Date().toISOString(); // When this ran = build time

  return (
    <div className="p-8 max-w-lg">
      <h1 className="text-2xl font-bold mb-4">Products (SSG example)</h1>
      <p className="text-sm text-zinc-500 mb-6">
        This page was generated at build time. The time below will only change
        when you run <code className="bg-zinc-100 px-1">pnpm build</code> again.
      </p>
      <p className="text-sm font-mono mb-6">Built at: {builtAt}</p>
      <ul className="list-disc list-inside space-y-2">
        {products.map((p) => (
          <li key={p.id}>
            <Link href={`/products/${p.id}`} className="text-blue-600 underline">
              {p.name}
            </Link>{" "}
            — ${p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
