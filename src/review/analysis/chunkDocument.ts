import type { Chunk } from "../../domain/Chunk";
import { hashString } from "../../utils/hashString";


export function chunkDocument(content: string): Chunk[] {
  if (content.length === 0) return [];

  const chunks: Chunk[] = [];
  let index = 0;

  const paragraphRegex = /[^\s][\s\S]*?(?=(?:\r?\n\s*\r?\n)|$)/g;

  const matches = content.matchAll(paragraphRegex);

  for (const match of matches) {
    const text = match[0];
    const start = match.index ?? 0;
    const end = start + text.length;

    chunks.push({
      id: `chunk-${hashString(text)}`,
      start,
      end,
      text,
      hash: hashString(text),
    });

    index++;
  }

  return chunks;
}
