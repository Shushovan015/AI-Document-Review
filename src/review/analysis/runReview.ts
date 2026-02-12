import type { Chunk } from "../../domain/Chunk";
import type { ReviewResult } from "../../domain/ReviewResult";
import { fakeReviewChunk } from "./fakeReviewer";

export type ReviewByChunkId = Record<string, ReviewResult[]>;

export function runReview(
    chunks: Chunk[],
    changedChunkIds: string[]
): Record<string, ReviewResult[]> {
    const results: Record<string, ReviewResult[]> = {};

    const reviewOnlyChanged = changedChunkIds.length > 0;

    for (const chunk of chunks) {
        if (reviewOnlyChanged && !changedChunkIds.includes(chunk.id)) {
            continue;
        }

        results[chunk.id] = fakeReviewChunk(chunk);
    }

    return results;
}
