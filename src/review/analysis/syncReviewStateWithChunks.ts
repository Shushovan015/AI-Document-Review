import type { Chunk } from "../../domain/Chunk";
import type { ReviewStateByChunkId } from "../../domain/ChunkReviewState";

export function syncReviewStateWithChunks(
  prev: ReviewStateByChunkId,
  chunks: Chunk[],
  changedChunkIds: string[]
): ReviewStateByChunkId {
  const changed = new Set(changedChunkIds);
  const next: ReviewStateByChunkId = {};

  for (const c of chunks) {
    const existing = prev[c.id];

    if (!existing || changed.has(c.id)) {
      next[c.id] = { status: "idle", results: [] };
    } else {
      next[c.id] = existing;
    }
  }

  return next;
}
