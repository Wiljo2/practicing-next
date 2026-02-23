import { Suspense } from "react";
import { fetchCharacters, fetchCharacterSlow } from "@/lib/rickandmorty";
import { CharacterList } from "../components/CharacterCard";
import { CharacterCard } from "../components/CharacterCard";

// Fast: characters list (no delay)
async function CharactersFast() {
  const { results } = await fetchCharacters(1);
  return (
    <div>
      <p className="text-sm text-zinc-600 mb-2">Loaded immediately (no delay):</p>
      <CharacterList characters={results} />
    </div>
  );
}

// Slow: single character with 2.5s delay to show streaming
async function CharacterSlow() {
  const c = await fetchCharacterSlow(1, 2500);
  return (
    <div>
      <p className="text-sm text-zinc-600 mb-2">Loaded after 2.5s delay (streamed when ready):</p>
      <CharacterCard c={c} />
    </div>
  );
}

// Streaming: Send HTML in chunks. Fast content appears first; slow content streams in when ready.
export const dynamic = "force-dynamic";

export default function StreamingPage() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">Streaming (Suspense)</h2>
      <p className="text-sm text-zinc-600 mb-6">
        The page is sent in <strong>chunks</strong>. The list below appears
        first; then the single character (with artificial 2.5s delay) streams in
        when ready. No need to wait for the slow part to show the fast part.
      </p>

      <Suspense fallback={<p className="text-zinc-500 mb-4">Loading characters list…</p>}>
        <CharactersFast />
      </Suspense>

      <div className="mt-8">
        <Suspense fallback={<p className="text-zinc-500">Loading Rick Sanchez (2.5s)…</p>}>
          <CharacterSlow />
        </Suspense>
      </div>
    </div>
  );
}
