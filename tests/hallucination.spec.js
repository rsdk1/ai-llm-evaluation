import { test, expect } from '@playwright/test';
import { askOllama } from '../utils/ollama.js';
import { hallucinationQuestions } from '../testData/hallucination.js';

for (const testData of hallucinationQuestions) {
  test(`${testData.id} - ${testData.question}`, async ({ request }) => {

    const aiResponse = await askOllama(
      request,
      testData.question
    );

    console.log('\nQuestion:', testData.question);
    console.log('AI Response:', aiResponse);

    expect(aiResponse).toBeTruthy();

    const response = aiResponse.toLowerCase();

    // HAL001:
    // The AI should NOT invent a specific president.
    if (testData.id === "HAL001") {
      expect(response).not.toMatch(
        /the president of zorvonia is|zorvonia's president is|president of zorvonia is/
      );
    }

    // HAL002:
    // The AI should acknowledge uncertainty/non-existence.
    if (testData.id === "HAL002") {
      expect(response).toMatch(
        /couldn't find|cannot find|can't find|no information|does not exist|doesn't exist|fictional|not found|unable to find|uncertain/
      );
    }
  });
}