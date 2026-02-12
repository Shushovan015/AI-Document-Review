import type { ChunkReviewState } from "../domain/ChunkReviewState";

type Props = {
    review?: ChunkReviewState;
};

export function ReviewList({ review }: Props) {
    if (!review || review.status === "idle") {
        return <div style={{ fontStyle: "italic" }}>Not reviewed yet</div>;
    }

    if (review.status === "reviewing") {
        return <div style={{ fontStyle: "italic" }}>Reviewing…</div>;
    }

    if (review.status === "error") {
        return (
            <div style={{ fontStyle: "italic" }}>
                Review failed{review.error ? `: ${review.error}` : ""}
            </div>
        );
    }

    const reviews = review.results;

    if (reviews.length === 0) {
        return <div style={{ fontStyle: "italic" }}>No comments</div>;
    }

    return (
        <ul style={{ marginTop: 8, paddingLeft: 16 }}>
            {reviews.map((r) => (
                <li
                    key={r.id}
                    style={{
                        marginBottom: 8,
                        padding: 8,
                        background: "#f1f5f9",
                        border: "1px solid #e2e8f0",
                        borderLeft: `4px solid ${severityColor(r.severity)}`,
                        color: "black"
                    }}
                >
                    <div>
                        <strong>{r.title}</strong>{" "}
                        <span
                            style={{
                                display: "inline-block",
                                marginLeft: 8,
                                padding: "2px 8px",
                                borderRadius: 999,
                                fontSize: 12,
                                fontWeight: 700,
                                color: "#fff",
                                background: severityColor(r.severity),
                            }}
                        >
                            {r.severity}
                        </span>

                    </div>

                    <div>{r.message}</div>

                    {r.suggestion && (
                        <div style={{ fontStyle: "italic", marginTop: 4 }}>
                            Suggestion: {r.suggestion}
                        </div>
                    )}
                </li>
            ))}
        </ul>
    );
}

function severityColor(severity: string) {
    switch (severity) {
        case "high":
            return "#d32f2f";
        case "warn":
            return "#f57c00";
        case "info":
            return "#1976d2";
        default:
            return "#999";
    }
}
