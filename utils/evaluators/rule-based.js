// 1. Check whether response contains expected text
export function containsExpected(response, expected) {
  return response
    .toLowerCase()
    .includes(expected.toLowerCase());
}

// 2. Check whether response exactly matches one of the expected answers
export function matchesExpectedAnswers(response, expectedAnswers) {
  const normalizedResponse = response
    .trim()
    .toLowerCase()
    .replace(/[.!?]+$/, '');

  return expectedAnswers
    .map(answer =>
      answer
        .trim()
        .toLowerCase()
        .replace(/[.!?]+$/, '')
    )
    .some(answer => normalizedResponse === answer);
}

// 3. Check expected word count
export function hasWordCount(response, expectedCount) {
  const words = response
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return words.length === expectedCount;
}

// 4. Check expected number of lines
export function hasLineCount(response, expectedCount) {
  const lines = response
    .split('\n')
    .map(line => line.trim())
    .filter(Boolean);

  return lines.length === expectedCount;
}

// 5. Check response does NOT contain unwanted text
export function doesNotContain(response, unwanted) {
  return !response
    .toLowerCase()
    .includes(unwanted.toLowerCase());
}

// 6. Check response matches a pattern
export function matchesPattern(response, pattern) {
  return pattern.test(response);
}