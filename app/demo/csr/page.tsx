"use client";

import { useEffect, useState } from "react";
import { CharacterList } from "../components/CharacterCard";
import type { Character } from "@/lib/rickandmorty";

type ApiResponse = { info: { count: number }; results: Character[] };

// CSR: Client-Side Rendering. Fetch runs in the browser after mount.
export default function CSRPage() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character?page=1")
      .then((res) => res.json())
      .then((json: ApiResponse) => {
        setData(json);
        setFetchedAt(new Date().toISOString());
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div>
        <h2 className="text-xl font-semibold mb-2">CSR — Client-Side Rendering</h2>
        <p className="text-sm text-zinc-600 mb-4">
          Data is fetched in the browser with <code className="bg-zinc-200 px-1">useEffect</code> after
          the page mounts. You see a loading state first.
        </p>
        <p className="text-zinc-500">Loading characters…</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-2">CSR — Client-Side Rendering</h2>
      <p className="text-sm text-zinc-600 mb-4">
        Data is fetched in the browser after the component mounts. Initial HTML
        has no list; then JavaScript runs and fills it in.
      </p>
      <p className="text-xs font-mono text-zinc-500 mb-4">Fetched at: {fetchedAt}</p>
      {data && <CharacterList characters={data.results} />}
    </div>
  );
}
