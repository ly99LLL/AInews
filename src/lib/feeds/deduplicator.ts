import { createHash } from "node:crypto";
import type { NormalizedArticle } from "./normalizer";

/**
 * Generate a content fingerprint for deduplication.
 * Uses SHA256 of normalized title + first 500 chars of description.
 */
export function generateContentHash(article: NormalizedArticle): string {
  const text = `${article.title}|${article.description?.substring(0, 500) || ""}`;
  return createHash("sha256").update(text).digest("hex");
}

/**
 * Compute Jaccard similarity between two sets of words.
 */
function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  const intersection = new Set([...a].filter((x) => b.has(x)));
  const union = new Set([...a, ...b]);
  return intersection.size / union.size;
}

/**
 * Tokenize text into word n-grams for fuzzy matching.
 */
function tokenize(text: string, n = 3): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter((w) => w.length > 2);

  const ngrams = new Set<string>();
  for (let i = 0; i <= words.length - n; i++) {
    ngrams.add(words.slice(i, i + n).join(" "));
  }
  // Also add individual words
  for (const word of words) {
    ngrams.add(word);
  }
  return ngrams;
}

/**
 * Check if two articles are near-duplicates.
 * Returns similarity score (0-1).
 */
export function computeSimilarity(a: NormalizedArticle, b: NormalizedArticle): number {
  // Exact URL match
  if (a.url === b.url || a.metadata?.originalUrl === b.url || a.url === b.metadata?.originalUrl) {
    return 1.0;
  }

  // Content hash match
  const hashA = generateContentHash(a);
  const hashB = generateContentHash(b);
  if (hashA === hashB) return 1.0;

  // Jaccard similarity on tokens
  const tokensA = tokenize(`${a.title} ${a.description || ""}`);
  const tokensB = tokenize(`${b.title} ${b.description || ""}`);
  return jaccardSimilarity(tokensA, tokensB);
}

/**
 * Check if article is a near-duplicate of any in the existing set.
 * Returns the existing article if duplicate found, null otherwise.
 */
export function findDuplicate(
  article: NormalizedArticle,
  existing: NormalizedArticle[],
  threshold = 0.8
): NormalizedArticle | null {
  for (const existingArticle of existing) {
    const similarity = computeSimilarity(article, existingArticle);
    if (similarity >= threshold) {
      return existingArticle;
    }
  }
  return null;
}

/**
 * Deduplicate a batch of articles against themselves and mark duplicates.
 */
export function deduplicateBatch(
  articles: NormalizedArticle[],
  threshold = 0.8
): { unique: NormalizedArticle[]; duplicates: Map<string, string[]> } {
  const unique: NormalizedArticle[] = [];
  const duplicates = new Map<string, string[]>();

  for (const article of articles) {
    const dup = findDuplicate(article, unique, threshold);
    if (dup) {
      const dupKey = dup.url;
      if (!duplicates.has(dupKey)) {
        duplicates.set(dupKey, []);
      }
      duplicates.get(dupKey)!.push(article.url);
    } else {
      unique.push(article);
    }
  }

  return { unique, duplicates };
}
