import { fetchCharactersISR } from "@/lib/rickandmorty";
import { CharacterList } from "../components/CharacterCard";

// ISR: Same as SSG but revalidates every 60 seconds. First request after 60s gets fresh data.
export default async function ISRPage() {
  const { results } = await fetchCharactersISR(1);
  const builtAt = new Date().toISOString();

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">ISR — Incremental Static Regeneration</h2>
      <p className="text-sm text-zinc-600 mb-4">
        Built at build time, but <strong>revalidates every 60 seconds</strong>.
        After 60s, the next request triggers a background rebuild; users see
        cached until then.
      </p>
      <p className="text-xs font-mono text-zinc-500 mb-4">Rendered at: {builtAt}</p>
      <CharacterList characters={results} />
    </div>
  );
}
