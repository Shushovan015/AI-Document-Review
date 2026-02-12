export type ReviewStatus = "idle" | "running" | "done" | "cancelled" | "error";

export type ReviewProgress = {
    reviewedChunks: number;
    totalChunks: number;
};

export type ReviewRunState = {
    status: ReviewStatus;
    runId: string;
    progress: ReviewProgress;
    error?: string;
    startedAt: number;
    finishedAt?: number;
};
