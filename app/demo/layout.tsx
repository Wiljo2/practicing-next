import Link from "next/link";

const demos = [
  { href: "/demo/ssg", label: "SSG", desc: "Static at build time" },
  { href: "/demo/isr", label: "ISR", desc: "Revalidate every 60s" },
  { href: "/demo/rsc", label: "RSC", desc: "Server Component fetch" },
  { href: "/demo/ssr", label: "SSR", desc: "Render on every request" },
  { href: "/demo/csr", label: "CSR", desc: "Client-side fetch" },
  { href: "/demo/streaming", label: "Streaming", desc: "Suspense + stream" },
] as const;

export default function DemoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-zinc-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">Rick and Morty API demos</h1>
        <p className="text-zinc-600 mb-6">
          Data from{" "}
          <a
            href="https://rickandmortyapi.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            rickandmortyapi.com
          </a>
        </p>
        <nav className="flex flex-wrap gap-2 mb-8">
          {demos.map(({ href, label, desc }) => (
            <Link
              key={href}
              href={href}
              className="px-4 py-2 rounded-lg bg-white border border-zinc-200 hover:bg-zinc-100 text-sm"
            >
              <span className="font-medium">{label}</span>
              <span className="text-zinc-500 ml-1">— {desc}</span>
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}
