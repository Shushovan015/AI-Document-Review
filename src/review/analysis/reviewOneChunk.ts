import type { Chunk } from "../../domain/Chunk";
import type { ReviewStateByChunkId } from "../../domain/ChunkReviewState";
import { reviewChunkAsync } from "./reviewChunkAsync";

type SetReviewState = (updater: (prev: ReviewStateByChunkId) => ReviewStateByChunkId) => void;

export async function reviewOneChunk(args: {
  chunk: Chunk;
  setReviewState: SetReviewState;
  getLatestChunkById: (id: string) => Chunk | undefined;
}) {
  const { chunk, setReviewState, getLatestChunkById } = args;

  const chunkId = chunk.id;
  const startHash = chunk.hash;

  setReviewState((prev) => ({
    ...prev,
    [chunkId]: {
      status: "reviewing",
      results: prev[chunkId]?.results ?? [],
      reviewedHash: startHash,
    },
  }));

  try {
    const results = await reviewChunkAsync(chunk);

    const latest = getLatestChunkById(chunkId);
    if (!latest || latest.hash !== startHash) {
      setReviewState((prev) => ({
        ...prev,
        [chunkId]: { status: "idle", results: [] },
      }));
      return;
    }

    setReviewState((prev) => ({
      ...prev,
      [chunkId]: { status: "done", results, reviewedHash: startHash },
    }));
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";

    const latest = getLatestChunkById(chunkId);
    if (!latest) return;

    setReviewState((prev) => ({
      ...prev,
      [chunkId]: {
        status: "error",
        results: prev[chunkId]?.results ?? [],
        error: message,
        reviewedHash: startHash,
      },
    }));
  }
}
