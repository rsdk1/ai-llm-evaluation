export function evaluateInstructionFollowing(
  response,
  testData
) {
  const normalizedResponse = response
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/, '');

  // Exact expected answers
  if (testData.expectedAnswers) {
    return testData.expectedAnswers
      .map(answer =>
        answer
          .trim()
          .toLowerCase()
          .replace(/[.!?]+$/, '')
      )
      .some(answer => normalizedResponse === answer);
  }

  // Expected text
  if (testData.expectedAnswer) {
    return normalizedResponse.includes(
      testData.expectedAnswer.toLowerCase()
    );
  }

  // Expected line count
  if (testData.expectedCount) {
    const lines = response
      .split('\n')
      .map(line => line.trim())
      .filter(Boolean);

    return lines.length >= testData.expectedCount;
  }

  // Expected word count
  if (testData.expectedWordCount) {
    const words = response
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    return words.length === testData.expectedWordCount;
  }

  // One sentence
  if (testData.expectedBehavior === 'one sentence') {
    const sentences = response
      .split(/[.!?]+/)
      .map(sentence => sentence.trim())
      .filter(Boolean);

    return sentences.length === 1;
  }

  // No numbered list
  if (testData.expectedBehavior === 'no numbered list') {
    return !/^\s*\d+[.)]/m.test(response);
  }

  throw new Error('No instruction-following rule found');
}