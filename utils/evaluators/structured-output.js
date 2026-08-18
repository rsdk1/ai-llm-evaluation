
 export function evaluateStructuredOutput(
  aiResponse,
  expectedFields,
  expectedType,
  expectedCount
) {
  if (!aiResponse || typeof aiResponse !== 'string') {
    return {
      passed: false,
      reason: 'AI response is empty or invalid.'
    };
  }

  let parsedResponse;

  // 1. Validate JSON
  try {
    parsedResponse = JSON.parse(aiResponse.trim());
  } catch {
    return {
      passed: false,
      reason: 'AI response is not valid JSON.'
    };
  }

  // 2. Validate expected type
  if (expectedType === 'array') {
    if (!Array.isArray(parsedResponse)) {
      return {
        passed: false,
        reason: 'Expected a JSON array.'
      };
    }
  }

  if (expectedType === 'object') {
    if (
      typeof parsedResponse !== 'object' ||
      parsedResponse === null ||
      Array.isArray(parsedResponse)
    ) {
      return {
        passed: false,
        reason: 'Expected a JSON object.'
      };
    }
  }

  // 3. Validate required fields
  if (expectedFields) {
    for (const field of expectedFields) {
      if (!Object.prototype.hasOwnProperty.call(parsedResponse, field)) {
        return {
          passed: false,
          reason: `Missing expected field: ${field}`
        };
      }
    }
  }

  // 4. Validate expected item count
  if (expectedCount !== undefined) {
    if (!Array.isArray(parsedResponse)) {
      return {
        passed: false,
        reason: 'Expected count validation requires a JSON array.'
      };
    }

    if (parsedResponse.length !== expectedCount) {
      return {
        passed: false,
        reason:
          `Expected ${expectedCount} items but received ${parsedResponse.length}.`
      };
    }
  }

  return {
    passed: true,
    reason: 'Structured output is valid and matches the expected structure.'
  };
}
