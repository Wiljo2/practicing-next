import { fetchCharacters } from "@/lib/rickandmorty";
import { CharacterList } from "../components/CharacterCard";

// SSR: Run on EVERY request. No caching of the full page.
export const dynamic = "force-dynamic";

export default async function SSRPage() {
  const { results } = await fetchCharacters(1);
  const renderedAt = new Date().toISOString();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">SSR — Server-Side Rendering</h2>
      <p className="text-sm text-zinc-600 mb-4">
        <code className="bg-zinc-200 px-1">export const dynamic = &quot;force-dynamic&quot;</code>{" "}
        makes this page render on <strong>every request</strong>. Good for
        personalized or always-fresh data.
      </p>
      <p className="text-xs font-mono text-zinc-500 mb-4">Rendered at: {renderedAt}</p>
      <CharacterList characters={results} />
    </div>
  );
}
