import { test, expect } from '@playwright/test';
import { evaluateConsistency } from '../../utils/evaluators/consistency.js';

test('Consistency pipeline should accept a consistent response', () => {

  const aiResponse =
    'The capital of India is New Delhi.';

  const result = evaluateConsistency(
    aiResponse,
    'The capital of India is New Delhi.'
  );

  console.log('AI Response:', aiResponse);
  console.log('Consistency Evaluation Result:', result);

  expect(result).toBe(true);
});


test('Consistency pipeline should reject an inconsistent response', () => {

  const aiResponse =
    'The capital of India is Mumbai.';

  const result = evaluateConsistency(
    aiResponse,
    'The capital of India is New Delhi.'
  );

  console.log('AI Response:', aiResponse);
  console.log('Consistency Evaluation Result:', result);

  expect(result).toBe(false);
});