import type { ReviewResult } from "../domain/ReviewResult";

type Props = {
    reviews?: ReviewResult[];
};

export function ReviewList({ reviews }: Props) {
    if (!reviews) {
        return <div style={{ fontStyle: "italic" }}>Not reviewed yet</div>;
    }

    if (reviews.length === 0) {
        return <div style={{ fontStyle: "italic" }}>No comments</div>;
    }

    return (
        <ul style={{ marginTop: 8, paddingLeft: 16 }}>
            {reviews.map((review) => (
                <li
                    key={review.id}
                    style={{
                        marginBottom: 8,
                        padding: 8,
                        background: "#f7f7f7",
                        borderLeft: `4px solid ${severityColor(review.severity)}`,
                    }}
                >
                    <div>
                        <strong>{review.title}</strong>{" "}
                        <span style={{ color: severityColor(review.severity) }}>
                            ({review.severity})
                        </span>
                    </div>

                    <div>{review.message}</div>

                    {review.suggestion && (
                        <div style={{ fontStyle: "italic", marginTop: 4 }}>
                            Suggestion: {review.suggestion}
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
