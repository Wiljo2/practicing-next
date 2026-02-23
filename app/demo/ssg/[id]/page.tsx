import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { fetchCharacter } from "@/lib/rickandmorty";

// This is what makes the build show ● (SSG): we pre-render these paths at build time.
export async function generateStaticParams() {
  return Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1) }));
}

export default async function SSGCharacterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numId = parseInt(id, 10);
  if (numId < 1 || numId > 10) notFound();

  const character = await fetchCharacter(numId);
  const builtAt = new Date().toISOString();

  return (
    <div className="max-w-sm">
      <Link href="/demo/ssg" className="text-blue-600 text-sm hover:underline mb-4 inline-block">
        ← Back to first 10 characters
      </Link>
      <div className="rounded-lg border border-zinc-200 overflow-hidden bg-white shadow-sm">
        <div className="relative h-64 w-full bg-zinc-100">
          <Image
            src={character.image}
            alt={character.name}
            fill
            className="object-cover"
            sizes="(max-width: 400px) 100vw, 400px"
          />
        </div>
        <div className="p-4">
          <h1 className="text-xl font-semibold">{character.name}</h1>
          <p className="text-sm text-zinc-600">{character.status} · {character.species}</p>
          <p className="text-xs text-zinc-500 mt-2">Location: {character.location.name}</p>
          <p className="text-xs font-mono text-zinc-400 mt-4">Built at: {builtAt}</p>
        </div>
      </div>
    </div>
  );
}
