import Link from "next/link";

export default function DemoIndex() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Choose a rendering strategy</h2>
      <ul className="space-y-3 text-sm text-zinc-600">
        <li>
          <Link href="/demo/ssg" className="text-blue-600 font-medium hover:underline">
            SSG
          </Link>{" "}
          — Built once at build time. Cached until next deploy.
        </li>
        <li>
          <Link href="/demo/isr" className="text-blue-600 font-medium hover:underline">
            ISR
          </Link>{" "}
          — Like SSG but revalidates every 60 seconds.
        </li>
        <li>
          <Link href="/demo/rsc" className="text-blue-600 font-medium hover:underline">
            RSC
          </Link>{" "}
          — React Server Component (default in App Router). Fetches on server.
        </li>
        <li>
          <Link href="/demo/ssr" className="text-blue-600 font-medium hover:underline">
            SSR
          </Link>{" "}
          — Renders on every request. Always fresh.
        </li>
        <li>
          <Link href="/demo/csr" className="text-blue-600 font-medium hover:underline">
            CSR
          </Link>{" "}
          — Fetches in the browser after mount. Loading state first.
        </li>
        <li>
          <Link href="/demo/streaming" className="text-blue-600 font-medium hover:underline">
            Streaming
          </Link>{" "}
          — HTML sent in chunks. Fast content first, slow content when ready.
        </li>
      </ul>
    </div>
  );
}
