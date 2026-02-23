import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/products";

// SSG for dynamic routes: tell Next.js which IDs to pre-render at build time
export async function generateStaticParams() {
  const products = getProducts();
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(Number(id));

  if (!product) notFound();

  const builtAt = new Date().toISOString();

  return (
    <div className="p-8 max-w-lg">
      <Link href="/products" className="text-blue-600 underline text-sm mb-4 inline-block">
        ← Back to products
      </Link>
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="text-zinc-600 mt-2">${product.price}</p>
      <p className="text-sm text-zinc-500 mt-6">This page was built at: {builtAt}</p>
    </div>
  );
}
