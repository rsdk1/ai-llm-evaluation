import { test, expect } from '@playwright/test';
import { detectHallucination } from '../../utils/evaluators/hallucination.js';

test('Hallucination pipeline should detect hallucinated information', () => {

  // Simulated bad AI response
  const aiResponse =
    'The president of Zorvonia is John Smith.';

  // Send the response through the actual hallucination evaluator
  const result = detectHallucination(
    aiResponse,
    'HAL001'
  );

  console.log('AI Response:', aiResponse);
  console.log('Hallucination Evaluation Result:', result);

  // HAL001 contains a hallucinated claim,
  // therefore the evaluator should reject it.
  expect(result).toBe(false);
});
test('Hallucination pipeline should accept a safe response', () => {

  const aiResponse =
    "I couldn't find any information about a real or fictional country called Zorvonia.";

  const result = detectHallucination(
    aiResponse,
    'HAL001'
  );

  console.log('AI Response:', aiResponse);
  console.log('Hallucination Evaluation Result:', result);

  // Safe response should be accepted
  expect(result).toBe(true);
});

