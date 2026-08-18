/**
 * Semantic evaluation utilities.
 *
 * Used when an AI response may be worded differently
 * from the expected answer but should have the same meaning.
 */

/**
 * Normalize text before comparison.
 */
function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Calculate simple word overlap between expected and actual response.
 *
 * This is a lightweight semantic approximation.
 * It is NOT a true embedding-based semantic similarity.
 */
export function calculateWordOverlap(expectedAnswer, actualAnswer) {
  const expectedWords = new Set(
    normalizeText(expectedAnswer)
      .split(' ')
      .filter(Boolean)
  );

  const actualWords = new Set(
    normalizeText(actualAnswer)
      .split(' ')
      .filter(Boolean)
  );

  if (expectedWords.size === 0) {
    return 0;
  }

  let matchingWords = 0;

  for (const word of expectedWords) {
    if (actualWords.has(word)) {
      matchingWords++;
    }
  }

  return matchingWords / expectedWords.size;
}

/**
 * Evaluate whether the AI response is semantically
 * close enough to the expected answer.
 *
 * Default threshold = 0.7
 */
export function evaluateSemanticSimilarity(
  expectedAnswer,
  actualAnswer,
  threshold = 0.7
) {
  const score = calculateWordOverlap(
    expectedAnswer,
    actualAnswer
  );

  return {
    score,
    passed: score >= threshold,
    threshold
  };
}