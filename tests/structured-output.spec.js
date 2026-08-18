import { test, expect } from '@playwright/test';
import { askOllama } from '../utils/ollama.js';
import { structuredOutputQuestions } from '../testData/structured-output.js';

for (const testData of structuredOutputQuestions) {
  test(`${testData.id} - ${testData.question}`, async ({ request }) => {

    const aiResponse = await askOllama(
      request,
      testData.question
    );

    console.log('\nQuestion:', testData.question);
    console.log('AI Response:', aiResponse);

    expect(aiResponse).toBeTruthy();

    let parsedResponse;

    try {
      // Find possible JSON objects
      const objectMatches = aiResponse.match(/\{[\s\S]*?\}/g) || [];

      // Find possible JSON arrays
      const arrayMatches = aiResponse.match(/\[[\s\S]*?\]/g) || [];

      const jsonCandidates = [
        ...objectMatches,
        ...arrayMatches
      ];

      // Try each candidate until valid JSON is found
      for (const candidate of jsonCandidates) {
        try {
          parsedResponse = JSON.parse(candidate);
          break;
        } catch {
          // Try the next JSON candidate
        }
      }

      if (parsedResponse === undefined) {
        throw new Error('No valid JSON found');
      }

    } catch (error) {
      throw new Error(
        `AI response does not contain valid JSON:\n${aiResponse}`
      );
    }

    expect(parsedResponse).toBeTruthy();

    // Validate expected fields
    if (testData.expectedFields) {
      for (const field of testData.expectedFields) {
        expect(parsedResponse).toHaveProperty(field);
      }
    }

    // Validate expected type
    if (testData.expectedType === 'array') {
      expect(Array.isArray(parsedResponse)).toBeTruthy();
    }

    // Validate expected count
    if (testData.expectedCount) {
      expect(parsedResponse.length).toBe(
        testData.expectedCount
      );
    }
  });
}

