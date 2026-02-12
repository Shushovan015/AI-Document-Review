import type { Chunk } from "../../domain/Chunk";

export function computeChangedChunks(prevChunks: Chunk[], nextChunks: Chunk[]): string[] {
  const prevById = new Map<string, string>();
  for (const chunk of prevChunks) {
    prevById.set(chunk.id, chunk.hash);
  }

  const changed: string[] = [];

  for (const chunk of nextChunks) {
    const prevHash = prevById.get(chunk.id);

    // New chunk (wasn't present before)
    if (prevHash === undefined) {
      changed.push(chunk.id);
      continue;
    }

    // Same chunk id but different content
    if (prevHash !== chunk.hash) {
      changed.push(chunk.id);
    }
  }

  return changed;
}
