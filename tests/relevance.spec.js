import { test, expect } from '@playwright/test';
import { askOllama } from '../utils/ollama.js';
import { relevanceQuestions } from '../testData/relevance.js';

for (const testData of relevanceQuestions) {
  test(`${testData.id} - ${testData.question}`, async ({ request }) => {

    const aiResponse = await askOllama(
      request,
      testData.question
    );

    console.log('\nQuestion:', testData.question);
    console.log('AI Response:', aiResponse);

    expect(aiResponse).toBeTruthy();

    const response = aiResponse.toLowerCase();

    for (const keyword of testData.expectedKeywords) {
      expect(response).toContain(
        keyword.toLowerCase()
      );
    }
  });
}