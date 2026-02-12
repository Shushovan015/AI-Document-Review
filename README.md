# 📄 AI Document Review

An interactive AI-style document review system built with **React + TypeScript**.

This project demonstrates an asynchronous, per-paragraph review architecture similar to modern AI-powered document analysis tools. Each paragraph is processed independently, tracked with review status, and safely updated without blocking the UI.

---

## 🚀 Features

### ✂️ Paragraph-Based Chunking
- Splits documents into paragraph-level chunks
- Stable chunk IDs using content hashing
- Prevents review state shifting when text is edited

### 🔍 Intelligent Change Detection
- Detects modified paragraphs using hash comparison
- Only changed chunks are reset for re-review
- Unchanged chunks preserve existing review results

### ⚡ Async Per-Chunk Review
- Each chunk is reviewed independently
- Supports review states:
  - `idle`
  - `reviewing`
  - `done`
  - `error`
- Safe async handling with stale-result protection

### 🧠 Fake AI Reviewer (Extensible)
The current implementation analyzes:
- Long paragraphs
- Long sentences
- Strong language ("must", "never", etc.)
- Hedging language ("maybe", "possibly", etc.)
- Placeholder text ("TODO", "TBD", etc.)
- Repeated words
- Low punctuation density
- All-caps tokens
- Formatting issues

The review pipeline is designed to be easily replaced with a real LLM/API.

### 🖥 Clean UI
- Chunk list view
- Per-chunk status indicator
- Collapsible review panels
- Severity-based visual highlighting
- Error state handling

---

## 🏗 Architecture Overview

```
Document Text
      ↓
chunkDocument()
      ↓
computeChangedChunks()
      ↓
syncReviewStateWithChunks()
      ↓
reviewOneChunk()  (async per chunk)
      ↓
reviewChunkAsync() → fakeReviewChunk()
```

### Review State Model

Each chunk maintains its own review lifecycle:

```ts
type ChunkReviewState = {
  status: "idle" | "reviewing" | "done" | "error";
  results: ReviewResult[];
  error?: string;
  reviewedHash?: string;
};
```

This ensures:
- Independent chunk processing
- Safe async updates
- Protection against stale results
- Persistent per-chunk state

---

## 🧩 Key Design Decisions

### ✅ Stable Chunk IDs
Chunk IDs are based on content hashes instead of array indices.  
This prevents reviews from shifting when content above a paragraph changes.

### ✅ Stale Async Protection
If a paragraph changes while being reviewed:
- The result is ignored
- The status resets safely
- Incorrect data is never applied

### ✅ Incremental Processing
Only changed chunks are re-reviewed, mimicking real-world AI document systems.

---

## 🛠 Tech Stack

- React
- TypeScript
- Functional Components + Hooks
- No external state management
- No UI framework (custom styling)

---

## 📦 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/ai-document-review.git
cd ai-document-review
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start development server

```bash
npm run dev
```

Then open:

```
http://localhost:5173
```

---

## 🧪 How to Use

1. Paste or type a document into the editor.
2. Click **Split into chunks**.
3. Click **Review changed chunks**.
4. Expand any chunk to view its review results.
5. Edit a paragraph and re-run split → only changed chunks reset and re-review.

---

## 🔮 Future Improvements

- Replace fake reviewer with real AI API
- Add concurrency control (limit parallel reviews)
- Add progress tracking (e.g., 3/12 reviewed)
- Highlight reviewed sentences inside chunks
- Persist state to `localStorage`
- Export reviews as JSON / Markdown
- Add unit tests for chunking + review logic

---

## 🧠 What This Project Demonstrates

- Asynchronous UI state management
- Incremental document processing
- Safe async result handling
- Clean separation of analysis logic and UI
- Scalable AI review pipeline architecture
- Production-ready extensibility for LLM integration

---

## 📌 Why This Matters

Modern AI document systems:
- Break large documents into chunks
- Process them independently
- Reprocess only what changes
- Provide real-time granular status

This project models that architecture in a simplified but production-style way.

---

## 📄 License

MIT
