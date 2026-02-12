import { useState } from "react";
import type { Chunk } from "../domain/Chunk";
import type { ChunkReviewState } from "../domain/ChunkReviewState";
import { ReviewList } from "./ReviewList";

type Props = {
    chunk: Chunk;
    review?: ChunkReviewState;
};

export function ChunkItem({ chunk, review }: Props) {
    const [open, setOpen] = useState(false);

    const status = review?.status ?? "idle";

    return (
        <li
            style={{
                border: "1px solid #ddd",
                borderRadius: 4,
                padding: 12,
                marginBottom: 12,
                background: "#fff",
            }}
        >
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
                <div style={{ marginBottom: 6 }}>
                    <strong>{chunk.id}</strong>
                </div>

                <div
                    style={{
                        fontSize: 12,
                        padding: "2px 8px",
                        borderRadius: 999,
                        border: "1px solid #ddd",
                        color: "black"
                    }}
                >
                    {status}
                </div>
            </div>

            <div style={{ fontSize: 12, color: "#555" }}>
                {chunk.start} – {chunk.end}
            </div>

            <div style={{ marginTop: 6 }}>
                <em>{chunk.text.slice(0, 80)}...</em>
            </div>

            <div style={{ fontSize: 12, marginTop: 4 }}>hash: {chunk.hash}</div>

            {review?.status === "error" && review.error && (
                <div style={{ marginTop: 8, color: "#d32f2f", fontWeight: 600 }}>
                    Error: {review.error}
                </div>
            )}

            <div style={{ marginTop: 8, fontSize: 12, color: "#555" }}>
                debug: status={review?.status ?? "undefined"} results={review?.results?.length ?? 0}
            </div>

            <button onClick={() => setOpen((v) => !v)} style={{ marginTop: 8 }}>
                {open ? "Hide reviews" : "Show reviews"}
            </button>

            {open && (
                <div style={{ marginTop: 8 }}>
                    <ReviewList review={review} />
                </div>
            )}
        </li>
    );
}
