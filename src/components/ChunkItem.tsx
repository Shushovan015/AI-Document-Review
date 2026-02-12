import { useState } from "react";
import type { Chunk } from "../domain/Chunk";
import type { ReviewResult } from "../domain/ReviewResult";
import { ReviewList } from "./ReviewList";

type Props = {
    chunk: Chunk;
    reviews?: ReviewResult[];
};

export function ChunkItem({ chunk, reviews }: Props) {
    const [open, setOpen] = useState(false);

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
            <div style={{ marginBottom: 6 }}>
                <strong>{chunk.id}</strong>
            </div>

            <div style={{ fontSize: 12, color: "#555" }}>
                {chunk.start} – {chunk.end}
            </div>

            <div style={{ marginTop: 6 }}>
                <em>{chunk.text.slice(0, 80)}...</em>
            </div>

            <div style={{ fontSize: 12, marginTop: 4 }}>
                hash: {chunk.hash}
            </div>

            <button
                onClick={() => setOpen((v) => !v)}
                style={{ marginTop: 8 }}
            >
                {open ? "Hide reviews" : "Show reviews"}
            </button>

            {open && (
                <div style={{ marginTop: 8 }}>
                    <ReviewList reviews={reviews} />
                </div>
            )}
        </li>
    );
}
