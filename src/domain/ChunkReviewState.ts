import type { ReviewResult } from "./ReviewResult";

export type ReviewStatus = "idle" | "reviewing" | "done" | "error";

export type ChunkReviewState = {
  status: ReviewStatus;
  results: ReviewResult[];
  error?: string;
  reviewedHash?: string;
};

export type ReviewStateByChunkId = Record<string, ChunkReviewState>;