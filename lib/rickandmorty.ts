const API = "https://rickandmortyapi.com/api";

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  location: { name: string };
};

export type CharactersResponse = {
  info: { count: number; pages: number };
  results: Character[];
};

export async function fetchCharacters(page = 1): Promise<CharactersResponse> {
  const res = await fetch(`${API}/character?page=${page}`, {
    cache: "force-cache", // default: cache indefinitely (SSG)
  });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export async function fetchCharactersISR(page = 1): Promise<CharactersResponse> {
  const res = await fetch(`${API}/character?page=${page}`, {
    next: { revalidate: 60 }, // ISR: revalidate every 60 seconds
  });
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export async function fetchCharacter(id: number): Promise<Character> {
  const res = await fetch(`${API}/character/${id}`);
  if (!res.ok) throw new Error("Failed to fetch");
  return res.json();
}

export async function fetchCharacterSlow(id: number, delayMs = 2000): Promise<Character> {
  await new Promise((r) => setTimeout(r, delayMs));
  return fetchCharacter(id);
}
