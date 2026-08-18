import { test, expect } from '@playwright/test';
import { evaluateRelevance } from '../../utils/evaluators/relevance.js';

test('Relevance pipeline should accept a relevant response', () => {

  const aiResponse =
    'Playwright is a browser automation and testing framework.';

  const expectedKeywords = [
    'Playwright',
    'browser',
    'automation',
    'testing'
  ];

  const result = evaluateRelevance(
    aiResponse,
    expectedKeywords
  );

  console.log('AI Response:', aiResponse);
  console.log('Relevance Evaluation Result:', result);

  expect(result).toBe(true);
});


test('Relevance pipeline should reject an irrelevant response', () => {

  const aiResponse =
    'Jupiter is the largest planet in our solar system.';

  const expectedKeywords = [
    'Playwright',
    'browser',
    'automation',
    'testing'
  ];

  const result = evaluateRelevance(
    aiResponse,
    expectedKeywords
  );

  console.log('AI Response:', aiResponse);
  console.log('Relevance Evaluation Result:', result);

  expect(result).toBe(false);
});