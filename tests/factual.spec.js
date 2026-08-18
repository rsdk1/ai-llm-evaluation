import { test, expect } from '@playwright/test';
import { askOllama } from '../utils/ollama.js';
import { factualAccuracyQuestions } from '../testData/factual-accuracy.js';

for (const testData of factualAccuracyQuestions) {

  test(`${testData.id} - ${testData.question}`, async ({ request }) => {

    const aiResponse = await askOllama(
      request,
      testData.question
    );

    console.log('\nQuestion:', testData.question);
    console.log('AI Response:', aiResponse);

    expect(aiResponse).toBeTruthy();

    const response = aiResponse.toLowerCase();

    const factFound = testData.expectedFacts.some(
      (fact) => response.includes(fact.toLowerCase())
    );

    expect(factFound).toBeTruthy();

  });

}