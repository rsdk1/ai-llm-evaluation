import { test, expect } from '@playwright/test';
import { evaluateFactualAccuracy } from '../../utils/evaluators/factual.js';

test('Factual pipeline should accept a correct fact', () => {

  const aiResponse = 'The capital of India is New Delhi.';

  const result = evaluateFactualAccuracy(
    aiResponse,
    ['New Delhi']
  );

  console.log('AI Response:', aiResponse);
  console.log('Factual Evaluation Result:', result);

  expect(result).toBe(true);
});


test('Factual pipeline should reject an incorrect fact', () => {

  const aiResponse = 'The capital of India is Mumbai.';

  const result = evaluateFactualAccuracy(
    aiResponse,
    ['New Delhi']
  );

  console.log('AI Response:', aiResponse);
  console.log('Factual Evaluation Result:', result);

  expect(result).toBe(false);
});