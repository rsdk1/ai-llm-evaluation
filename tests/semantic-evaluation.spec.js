import { test, expect } from '@playwright/test';
import { askOllama } from '../utils/ollama.js';
import { semanticEvaluationQuestions } from '../testData/semantic-evaluation.js';

import { evaluateSemanticSimilarity } from '../utils/evaluators/semantic.js';
import { evaluateWithLLMJudge } from '../utils/evaluators/llm-judge.js';
import { classifyResult } from '../utils/result/result-classifier.js';

for (const testData of semanticEvaluationQuestions) {
  test(`${testData.id} - ${testData.question}`, async ({ request }) => {

    const aiResponse = await askOllama(
      request,
      testData.question
    );

    console.log('\nQuestion:', testData.question);
    console.log('AI Response:', aiResponse);

    expect(aiResponse).toBeTruthy();

    // 1. Semantic evaluation
    const semanticResult = evaluateSemanticSimilarity(
      testData.expectedMeaning,
      aiResponse
    );

    console.log('Semantic Score:', semanticResult.score);
    console.log('Semantic Passed:', semanticResult.passed);

    // 2. LLM Judge
    const judgeResult = await evaluateWithLLMJudge(
      request,
      testData.question,
      testData.expectedMeaning,
      aiResponse
    );

    console.log('LLM Judge Score:', judgeResult.score);
    console.log('LLM Judge Verdict:', judgeResult.verdict);
    console.log('LLM Judge Reason:', judgeResult.reason);

    // 3. Final classification
    const finalResult = classifyResult(
      judgeResult.score
    );

    console.log('Final Result:', finalResult.verdict);
    console.log('Final Reason:', finalResult.reason);

    // 4. Final assertion
    expect(finalResult.verdict).toBe('PASS');
  });
}
