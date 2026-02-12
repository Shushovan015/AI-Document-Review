import type { Chunk } from "../../domain/Chunk";
import type { ReviewResult } from "../../domain/ReviewResult";
import { fakeReviewChunk } from "./fakeReviewer";

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export async function reviewChunkAsync(chunk: Chunk): Promise<ReviewResult[]> {
    await sleep(250 + Math.floor(Math.random() * 650));
    return fakeReviewChunk(chunk);
}
