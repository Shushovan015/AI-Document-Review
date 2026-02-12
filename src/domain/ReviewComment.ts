export type ReviewSeverity = "info" | "warn" | "high";
export type ReviewKind = "risk" | "suggestion" | "highlight";

export type ReviewComment = {
  id: string;
  chunkId: string;
  range: { start: number; end: number };
  severity: ReviewSeverity;
  kind: ReviewKind;
  message: string;
  suggestedEdit?: string;
};

