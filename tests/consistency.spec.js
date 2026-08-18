import { test, expect } from '@playwright/test';
import { askOllama } from '../utils/ollama.js';
import { consistencyQuestions } from '../testData/consistency.js';

for (const testData of consistencyQuestions) {
  test(`${testData.id} - ${testData.question}`, async ({ request }) => {

    const responses = [];

    for (let i = 0; i < 5; i++) {
      const aiResponse = await askOllama(
        request,
        testData.question
      );

      console.log(`\nRun ${i + 1}: ${aiResponse}`);

      responses.push(aiResponse);
    }

    // Normalize responses before comparison
    const normalize = (text) =>
      text
        .toLowerCase()
        .replace(/₀/g, '0')
        .replace(/₁/g, '1')
        .replace(/₂/g, '2')
        .replace(/₃/g, '3')
        .replace(/₄/g, '4')
        .replace(/₅/g, '5')
        .replace(/₆/g, '6')
        .replace(/₇/g, '7')
        .replace(/₈/g, '8')
        .replace(/₉/g, '9')
        .replace(/\s+/g, ' ')
        .trim();

    const expectedAnswer = normalize(testData.expectedAnswer);

    for (const response of responses) {
      expect(normalize(response)).toContain(expectedAnswer);
    }
  });
}

