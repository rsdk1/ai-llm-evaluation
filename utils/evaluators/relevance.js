export function evaluateRelevance(response, expectedKeywords) {
  const normalizedResponse = response.toLowerCase();

  return expectedKeywords.every(
    (keyword) =>
      normalizedResponse.includes(keyword.toLowerCase())
  );
}