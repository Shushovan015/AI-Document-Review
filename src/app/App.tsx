import { useState } from "react";
import type { Chunk } from "../domain/Chunk";
import type { ReviewResult } from "../domain/ReviewResult";
import "./App.css";

import { chunkDocument } from "../review/analysis/chunkDocument";
import { computeChangedChunks } from "../review/analysis/computeChangedChunks";
import { runReview } from "../review/analysis/runReview";

import { ChunkItem } from "../components/ChunkItem";

function App() {
  const [text, setText] = useState("");
  const [chunks, setChunks] = useState<Chunk[]>([]);
  const [changedChunkIds, setChangedChunkIds] = useState<string[]>([]);
  const [reviewState, setReviewState] = useState<
    Record<string, ReviewResult[]>
  >({});

  const handleSplit = () => {
    const nextChunks = chunkDocument(text);
    const changed = computeChangedChunks(chunks, nextChunks);

    setChunks(nextChunks);
    setChangedChunkIds(changed);
    setReviewState({});
  };

  const handleReview = () => {
    const results = runReview(chunks, changedChunkIds);
    setReviewState(results);
  };

  return (
    <div style={{ padding: 16, maxWidth: 900, margin: "0 auto" }}>
      <h2>Document</h2>

      <div style={{ marginBottom: 8 }}>
        Length: {text.length} characters
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={10}
        style={{ width: "100%" }}
      />

      <br />
      <br />

      <button onClick={handleSplit}>Split into chunks</button>{" "}
      <button onClick={handleReview}>Review changed chunks</button>

      <h2 style={{ marginTop: 24 }}>Changed chunks</h2>
      {changedChunkIds.length === 0 ? (
        <div>No changes detected</div>
      ) : (
        <ul>
          {changedChunkIds.map((id) => (
            <li key={id}>{id}</li>
          ))}
        </ul>
      )}

      <h2 style={{ marginTop: 24 }}>Chunks ({chunks.length})</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {chunks.map((chunk) => (
          <ChunkItem
            key={chunk.id}
            chunk={chunk}
            reviews={reviewState[chunk.id]}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
