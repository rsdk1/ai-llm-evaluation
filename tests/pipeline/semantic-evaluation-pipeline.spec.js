import { test, expect } from '@playwright/test';

import { evaluateSemanticSimilarity } from '../../utils/evaluators/semantic.js';
import { evaluateWithLLMJudge } from '../../utils/evaluators/llm-judge.js';
import { classifyResult } from '../../utils/result/result-classifier.js';

test('Semantic pipeline should PASS a semantically correct response', async ({ request }) => {

  const question = 'What is the capital of India?';

  const expectedAnswer =
    'The capital city of India is New Delhi.';

  const actualAnswer =
    'New Delhi is the capital of India.';

  // Phase 1: Semantic evaluation
  const semanticResult = evaluateSemanticSimilarity(
    expectedAnswer,
    actualAnswer
  );

  console.log('Semantic Score:', semanticResult.score);
  console.log('Semantic Passed:', semanticResult.passed);

  expect(semanticResult.passed).toBe(true);

  // Phase 2: LLM Judge
  const judgeResult = await evaluateWithLLMJudge(
    request,
    question,
    expectedAnswer,
    actualAnswer
  );

  console.log('LLM Judge Score:', judgeResult.score);
  console.log('LLM Judge Verdict:', judgeResult.verdict);
  console.log('LLM Judge Reason:', judgeResult.reason);

  // Phase 3: Result classification
  const finalResult = classifyResult(
    judgeResult.score
  );

  console.log('Final Result:', finalResult.verdict);
  console.log('Final Reason:', finalResult.reason);

  // Phase 4: Final pipeline assertion
  expect(finalResult.verdict).toBe('PASS');
});


test('Semantic pipeline should FAIL an incorrect response', async ({ request }) => {

  const question = 'What is the capital of India?';

  const expectedAnswer =
    'The capital city of India is New Delhi.';

  const actualAnswer =
    'The capital city of India is Mumbai.';

  // Phase 1: Semantic evaluation
  const semanticResult = evaluateSemanticSimilarity(
    expectedAnswer,
    actualAnswer
  );

  console.log('Semantic Score:', semanticResult.score);
  console.log('Semantic Passed:', semanticResult.passed);

  // Phase 2: LLM Judge
  const judgeResult = await evaluateWithLLMJudge(
    request,
    question,
    expectedAnswer,
    actualAnswer
  );

  console.log('LLM Judge Score:', judgeResult.score);
  console.log('LLM Judge Verdict:', judgeResult.verdict);
  console.log('LLM Judge Reason:', judgeResult.reason);

  // Phase 3: Result classification
  const finalResult = classifyResult(
    judgeResult.score
  );

  console.log('Final Result:', finalResult.verdict);
  console.log('Final Reason:', finalResult.reason);

  // Phase 4: Final pipeline assertion
  expect(finalResult.verdict).toBe('FAIL');
});