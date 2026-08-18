export function classifyResult(
  score,
  passThreshold = 0.90,
  reviewThreshold = 0.70
) {
  if (typeof score !== 'number' || Number.isNaN(score)) {
    throw new Error(`Invalid evaluation score: ${score}`);
  }

  if (score < 0 || score > 1) {
    throw new Error(`Score must be between 0 and 1: ${score}`);
  }

  if (score >= passThreshold) {
    return {
      verdict: 'PASS',
      score,
      reason: `Score ${score} meets the PASS threshold.`
    };
  }

  if (score >= reviewThreshold) {
    return {
      verdict: 'REVIEW',
      score,
      reason: `Score ${score} requires manual review.`
    };
  }

  return {
    verdict: 'FAIL',
    score,
    reason: `Score ${score} is below the acceptable threshold.`
  };
}