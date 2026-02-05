# AI Document Review System — Specification (MVP)

## 1. Overview & MVP Scope

The AI Document Review System is a frontend-focused web application that allows a user to write or paste a document and request an AI-powered review. The AI is simulated for the MVP but behaves like a real asynchronous service.

### Core capabilities (MVP)

* The user can type or paste a single plain-text document into an editor.
* The user can start an AI review by clicking a **Review** button.
* The review runs asynchronously and shows progress while running.
* The user can cancel a running review at any time.
* When the review completes, the UI displays a structured list of review comments, including risks, suggestions, and highlights.
* Clicking a review comment focuses or scrolls to the relevant text range in the document.
* If the document is edited and reviewed again, only the changed parts of the document are re-reviewed.
* Previously reviewed unchanged parts are reused from cache and return instantly.

### Non-goals (explicitly out of scope for MVP)

* No authentication or user accounts
* No backend or real AI integration
* No rich-text formatting (plain text only)
* No multi-document management

---

## 2. UI Structure & Components

### AppShell

* Root layout component
* Responsible for page layout (editor on the left, review panel on the right, toolbar on top)
* Owns high-level application state and wires child components together

### Toolbar

* Displays **Review** and **Cancel** buttons
* Shows current review status (idle, running, done, cancelled, error)
* May optionally show cache statistics (hits/misses)
* Does not own document or review data; only triggers actions

### EditorPane

* Plain textarea for document editing
* Displays document metadata (character count, version)
* Receives document content via props
* Emits changes via callbacks (e.g., `onChange(content)`)

### ReviewPane

* Displays the list of review comments
* Read-only view of review results
* Optionally supports filtering by severity or kind (MVP+)

### CommentItem

* Displays a single review comment
* Shows severity, kind, message, and a short text snippet
* On click, focuses or scrolls the editor to the comment’s text range

---

## 3. Core Domain Types (Conceptual)

### DocumentModel

* `id: string`
* `content: string`
* `version: number` (incremented on each edit)

### Chunk

* `id: string`
* `start: number` (offset in document)
* `end: number` (offset in document)
* `text: string`
* `hash: string` (used for change detection and caching)

### ReviewComment

* `id: string`
* `chunkId: string`
* `range: { start: number; end: number }` (absolute offsets in the current document)
* `severity: "info" | "warn" | "high"`
* `kind: "risk" | "suggestion" | "highlight"`
* `message: string`
* `suggestedEdit?: string`

### ReviewRunState

* `status: "idle" | "running" | "done" | "cancelled" | "error"`
* `runId: string`
* `progress: { reviewedChunks: number; totalChunks: number }`
* `error?: string`
* `startedAt: number`
* `finishedAt?: number`

### Reviewer Identity

* Reviewer has a fixed `reviewerVersion` (e.g. `fake-ai-v1`)
* Used for cache invalidation and future upgrades

---

## 4. Async Review Workflow

### Status transitions

* `idle` → (user clicks Review) → `running`
* `running` → (user clicks Cancel) → `cancelled`
* `running` → (all chunks reviewed) → `done`
* `running` → (unexpected failure) → `error`
* `done | cancelled | error` → (user edits document) → results become stale
* `done | cancelled | error` → (user clicks Review again) → `running`

### Concurrency rules

* Each review run has a unique `runId`
* Only the latest `runId` is allowed to update UI state
* Late results from older runs are ignored

### Result handling

* Cached results are applied immediately at the start of a run
* Newly reviewed chunks stream in and replace stale results
* Cancelling a run stops in-flight chunk reviews but keeps cached data

---

## 5. Caching Strategy

### Cache scope

* In-memory cache (JavaScript `Map`)
* Cache is cleared on page refresh
* No persistence in MVP

### Cache key format

* `reviewerVersion | documentId | chunkId | chunkHash`

### Reuse vs invalidation rules

* If `chunkHash` is unchanged, reuse cached comments
* If `chunkHash` has changed, re-review that chunk
* If `reviewerVersion` changes, invalidate all cached results

### Safety rules

* Cache writes only occur if the runId is still current
* Cache reads are allowed at any time

---

## 6. Partial Re-analysis Strategy

The document is split into fixed-size chunks (approximately N characters, split on whitespace where possible).

On each review:

1. The document is re-chunked.
2. Each chunk’s hash is computed.
3. New chunks are compared with previous chunks by `chunkId` and `hash`.
4. Only chunks whose hash has changed are sent to the reviewer.
5. Unchanged chunks reuse cached review comments.

This strategy favors correctness and simplicity over optimal performance and is suitable for an MVP.
