import Image from "next/image";
import type { Character } from "@/lib/rickandmorty";

export function CharacterCard({ c }: { c: Character }) {
  return (
    <div className="rounded-lg border border-zinc-200 overflow-hidden bg-white shadow-sm">
      <div className="relative h-32 w-full bg-zinc-100">
        <Image
          src={c.image}
          alt={c.name}
          fill
          className="object-cover"
          sizes="(max-width: 200px) 100vw, 200px"
        />
      </div>
      <div className="p-3">
        <p className="font-semibold truncate">{c.name}</p>
        <p className="text-xs text-zinc-500">
          {c.status} · {c.species}
        </p>
      </div>
    </div>
  );
}

export function CharacterList({ characters }: { characters: Character[] }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {characters.map((c) => (
        <CharacterCard key={c.id} c={c} />
      ))}
    </div>
  );
}
