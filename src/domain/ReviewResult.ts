import type { ReviewSeverity } from "./ReviewComment";

export type ReviewType = "clarity" | "grammar" | "consistency" | "missing-info" | "style"

export type ReviewResult = {
    id: string;
    chunkId: string;
    title: string;
    severity: ReviewSeverity;
    type?: ReviewType;
    message: string;
    suggestion?: string;
    startOffset?: number;
    endOffset?: number;
    createdAt?: string;
}
