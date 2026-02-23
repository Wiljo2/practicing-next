import { fetchCharacters } from "@/lib/rickandmorty";
import { CharacterList } from "../components/CharacterCard";

// RSC: React Server Component. This entire page runs on the SERVER only.
// No 'use client' = server component. You can async/await and fetch directly.
export default async function RSCPage() {
  const { results } = await fetchCharacters(1);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">RSC — React Server Components</h2>
      <p className="text-sm text-zinc-600 mb-4">
        In the App Router, components are <strong>Server Components</strong> by
        default. This page runs on the server: it fetches data and renders HTML
        that is sent to the client. No JavaScript for this component in the
        browser.
      </p>
      <CharacterList characters={results} />
    </div>
  );
}
