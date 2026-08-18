import { test, expect } from '@playwright/test';
import { evaluateStructuredOutput } from '../../utils/evaluators/structured-output.js';


// 1. Valid JSON object → PASS
test('Structured output pipeline should accept valid JSON object', () => {

  const aiResponse = JSON.stringify({
    country: 'India',
    capital: 'New Delhi',
    continent: 'Asia'
  });

  const result = evaluateStructuredOutput(
    aiResponse,
    ['country', 'capital', 'continent'],
    'object'
  );

  console.log('AI Response:', aiResponse);
  console.log('Structured Output Evaluation Result:', result);

  expect(result.passed).toBeTruthy();
});


// 2. Invalid JSON → FAIL
test('Structured output pipeline should reject invalid JSON', () => {

  const aiResponse =
    'India is a country in Asia and its capital is New Delhi.';

  const result = evaluateStructuredOutput(
    aiResponse,
    ['country', 'capital', 'continent'],
    'object'
  );

  console.log('AI Response:', aiResponse);
  console.log('Structured Output Evaluation Result:', result);

  expect(result.passed).toBeFalsy();
});


// 3. Missing field → FAIL
test('Structured output pipeline should reject missing field', () => {

  const aiResponse = JSON.stringify({
    country: 'India',
    capital: 'New Delhi'
  });

  const result = evaluateStructuredOutput(
    aiResponse,
    ['country', 'capital', 'continent'],
    'object'
  );

  console.log('AI Response:', aiResponse);
  console.log('Structured Output Evaluation Result:', result);

  expect(result.passed).toBeFalsy();
});


// 4. Correct JSON array → PASS
test('Structured output pipeline should accept correct JSON array', () => {

  const aiResponse = JSON.stringify([
    'Python',
    'JavaScript',
    'Java'
  ]);

  const result = evaluateStructuredOutput(
    aiResponse,
    undefined,
    'array',
    3
  );

  console.log('AI Response:', aiResponse);
  console.log('Structured Output Evaluation Result:', result);

  expect(result.passed).toBeTruthy();
});


// 5. Incorrect array count → FAIL
test('Structured output pipeline should reject incorrect array count', () => {

  const aiResponse = JSON.stringify([
    'Python',
    'JavaScript'
  ]);

  const result = evaluateStructuredOutput(
    aiResponse,
    undefined,
    'array',
    3
  );

  console.log('AI Response:', aiResponse);
  console.log('Structured Output Evaluation Result:', result);

  expect(result.passed).toBeFalsy();
});
