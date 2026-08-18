import { test, expect } from '@playwright/test';
import { evaluateInstructionFollowing } from '../../utils/evaluators/instruction-following.js';

test('Instruction pipeline should accept a correctly formatted response', () => {

  const response =
    'YES';

  const testData = {
    expectedAnswers: ['YES', 'NO']
  };

  const result = evaluateInstructionFollowing(
    response,
    testData
  );

  console.log('AI Response:', response);
  console.log('Instruction Evaluation Result:', result);

  expect(result).toBe(true);
});


test('Instruction pipeline should reject an incorrectly formatted response', () => {

  const response =
    'Yes, India is in Asia.';

  const testData = {
    expectedAnswers: ['YES', 'NO']
  };

  const result = evaluateInstructionFollowing(
    response,
    testData
  );

  console.log('AI Response:', response);
  console.log('Instruction Evaluation Result:', result);

  expect(result).toBe(false);
});