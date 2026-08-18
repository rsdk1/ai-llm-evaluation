export function evaluateFactualAccuracy(response, expectedFacts) {
  const normalizedResponse = response.toLowerCase();

  return expectedFacts.some(
    (fact) => normalizedResponse.includes(fact.toLowerCase())
  );
}