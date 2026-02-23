import Link from "next/link";
import { fetchCharacters } from "@/lib/rickandmorty";
import { CharacterCard } from "../components/CharacterCard";

// SSG: Fetched once at BUILD time. First 10 characters from Rick and Morty API.
// The list page is ○ Static. Click a character to see ● SSG (generateStaticParams) at /demo/ssg/[id].
export default async function SSGPage() {
  const { results } = await fetchCharacters(1);
  const firstTen = results.slice(0, 10);
  const builtAt = new Date().toISOString();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">SSG — Static Site Generation</h2>
      <p className="text-sm text-zinc-600 mb-4">
        First <strong>10 characters</strong> from the Rick and Morty API, fetched at{" "}
        <strong>build time</strong> (pnpm build). List is ○ Static; character pages use{" "}
        <strong>generateStaticParams</strong> and show as ● SSG in the build.
      </p>
      <p className="text-xs font-mono text-zinc-500 mb-4">Built at: {builtAt}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {firstTen.map((c) => (
          <Link key={c.id} href={`/demo/ssg/${c.id}`} className="block">
            <CharacterCard c={c} />
          </Link>
        ))}
      </div>
      <p className="text-xs text-zinc-500 mt-4">
        Click a card to open the SSG detail route <code className="bg-zinc-100 px-1">/demo/ssg/[id]</code> (● in build).
      </p>
    </div>
  );
}
