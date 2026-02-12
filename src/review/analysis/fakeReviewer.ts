// src/review/fakeReviewer.ts
import type { Chunk } from "../../domain/Chunk";
import type { ReviewResult } from "../../domain/ReviewResult";
import type { ReviewSeverity } from "../../domain/ReviewComment";

export function fakeReviewChunk(chunk: Chunk): ReviewResult[] {
    const text = (chunk.text ?? "").trim();
    if (!text) return [];

    const results: ReviewResult[] = [];
    let i = 0;

    const add = (severity: ReviewSeverity, title: string, message: string) => {
        results.push({
            id: `${chunk.id}::${i++}`,
            chunkId: chunk.id,
            severity,
            title,
            message,
        });
    };

    const wordCount = countWords(text);

    if (wordCount >= 140) {
        add(
            "warn",
            "Chunk is long",
            `This chunk is about ${wordCount} words. Consider splitting it into smaller paragraphs for easier review.`
        );
    } else if (wordCount >= 90) {
        add(
            "info",
            "Possibly long chunk",
            `This chunk is about ${wordCount} words. If readers struggle, consider splitting.`
        );
    }

    const sentences = splitIntoSentences(text);
    const longSentences = sentences.filter((s) => countWords(s) >= 30);
    if (longSentences.length >= 2) {
        add(
            "warn",
            "Sentences may be too long",
            `Found ${longSentences.length} long sentences (30+ words). Consider splitting them for clarity.`
        );
    } else if (longSentences.length === 1) {
        add(
            "info",
            "One long sentence",
            "There is one long sentence (30+ words). Consider simplifying."
        );
    }

    const strongTerms = ["must", "always", "never", "guarantee", "ensures", "prove"];
    const strongHits = findKeywordHits(text, strongTerms);
    if (strongHits.length > 0) {
        add(
            "warn",
            "Strong language",
            `Words like ${formatList(strongHits)} can read as absolute. Consider softening or adding evidence.`
        );
    }

    const hedgeTerms = ["maybe", "might", "possibly", "i think", "i believe", "somewhat"];
    const hedgeHits = findKeywordHits(text.toLowerCase(), hedgeTerms);
    if (hedgeHits.length > 0) {
        add(
            "info",
            "Hedging language",
            `Phrases like ${formatList(hedgeHits)} may reduce confidence. If appropriate, be more specific.`
        );
    }

    const placeholderTerms = ["todo", "tbd", "xxx", "fixme"];
    const placeholderHits = findKeywordHits(text.toLowerCase(), placeholderTerms);
    if (placeholderHits.length > 0) {
        add(
            "high",
            "Placeholder found",
            `Found ${formatList(placeholderHits)}. Replace placeholders before finalizing.`
        );
    }

    const repeated = findRepeatedWords(text, 3);
    if (repeated.length >= 2) {
        add(
            "info",
            "Possible repetition",
            `Repeated words detected: ${formatList(repeated.slice(0, 6))}${repeated.length > 6 ? "…" : ""}`
        );
    }

    const punctuationCount = (text.match(/[.,;:!?]/g) ?? []).length;
    const punctuationPer100Words = wordCount > 0 ? (punctuationCount / wordCount) * 100 : 0;
    if (wordCount >= 25 && punctuationPer100Words < 2) {
        add(
            "warn",
            "Low punctuation",
            "This chunk has very little punctuation for its length. Consider breaking it up for readability."
        );
    }

    const capsTokens = (text.match(/\b[A-Z]{4,}\b/g) ?? []).filter((t) => t !== "HTTP" && t !== "HTTPS");
    if (capsTokens.length >= 2) {
        add(
            "info",
            "All-caps terms",
            `Multiple ALL-CAPS tokens detected (${formatList(unique(capsTokens).slice(0, 6))}). If not intentional, consider normal casing.`
        );
    }

    if (text.includes("  ")) {
        add("info", "Formatting", "Found double spaces. Consider normalizing whitespace.");
    }

    return results;
}


function countWords(s: string): number {
    const tokens = s.trim().split(/\s+/).filter(Boolean);
    return tokens.length;
}

function splitIntoSentences(s: string): string[] {
    return s
        .split(/(?<=[.!?])\s+/)
        .map((x) => x.trim())
        .filter((x) => x.length > 0);
}

function findKeywordHits(text: string, keywords: string[]): string[] {
    const hits: string[] = [];
    for (const k of keywords) {
        const needle = k.toLowerCase();
        const isPhrase = needle.includes(" ");
        const re = isPhrase
            ? null
            : new RegExp(`\\b${escapeRegExp(needle)}\\b`, "i");

        if (isPhrase) {
            if (text.toLowerCase().includes(needle)) hits.push(k);
        } else {
            if (re!.test(text)) hits.push(k);
        }
    }
    return hits;
}

function findRepeatedWords(text: string, minCount: number): string[] {
    const words = (text.toLowerCase().match(/\b[a-z']+\b/g) ?? []).filter(Boolean);
    const stop = new Set([
        "the", "a", "an", "and", "or", "but", "if", "then", "to", "of", "in", "on", "for", "with", "at", "by", "from",
        "is", "are", "was", "were", "be", "been", "being", "this", "that", "these", "those", "it", "as", "we", "you", "i",
        "they", "he", "she", "them", "his", "her", "our", "their", "not", "no", "yes", "do", "does", "did", "can", "could",
        "should", "would", "will", "may", "might", "must"
    ]);

    const counts = new Map<string, number>();
    for (const w of words) {
        if (w.length <= 2) continue;
        if (stop.has(w)) continue;
        counts.set(w, (counts.get(w) ?? 0) + 1);
    }

    const repeated = [...counts.entries()]
        .filter(([, c]) => c >= minCount)
        .sort((a, b) => b[1] - a[1])
        .map(([w]) => w);

    return repeated;
}

function formatList(items: string[]): string {
    const u = unique(items);
    if (u.length === 1) return `"${u[0]}"`;
    if (u.length === 2) return `"${u[0]}" and "${u[1]}"`;
    return u.map((x) => `"${x}"`).join(", ");
}

function unique<T>(arr: T[]): T[] {
    return [...new Set(arr)];
}

function escapeRegExp(s: string): string {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
