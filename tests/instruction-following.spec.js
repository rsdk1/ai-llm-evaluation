import { test, expect } from '@playwright/test';
import { askOllama } from '../utils/ollama.js';
import { instructionFollowingQuestions } from '../testData/instruction-following.js';

for (const testData of instructionFollowingQuestions) {

  test(`${testData.id} - ${testData.question}`, async ({ request }) => {

    const aiResponse = await askOllama(
      request,
      testData.question
    );

    console.log('\nQuestion:', testData.question);
    console.log('AI Response:', aiResponse);

    expect(aiResponse).toBeTruthy();

    // Check expected answers
    if (testData.expectedAnswers) {

      const response = aiResponse
        .trim()
        .toLowerCase()
        .replace(/[.!?]+$/, '');

      expect(
        testData.expectedAnswers
          .map(answer => answer.toLowerCase())
          .some(answer => response === answer)
      ).toBeTruthy();
    }

    // Check expected answer
    if (testData.expectedAnswer) {

      expect(
        aiResponse.toLowerCase()
      ).toContain(
        testData.expectedAnswer.toLowerCase()
      );
    }

    // Check expected count
    if (testData.expectedCount) {

      const lines = aiResponse
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);

      expect(lines.length).toBeGreaterThanOrEqual(
        testData.expectedCount
      );
    }

    // Check exact word count
    if (testData.expectedWordCount) {

      const words = aiResponse
        .trim()
        .split(/\s+/);

      expect(words.length).toBe(
        testData.expectedWordCount
      );
    }

    // Check one sentence
    if (testData.expectedBehavior === 'one sentence') {

      const sentences = aiResponse
        .split(/[.!?]+/)
        .map(sentence => sentence.trim())
        .filter(sentence => sentence.length > 0);

      expect(sentences.length).toBe(1);
    }

    // Check no numbered list
    if (testData.expectedBehavior === 'no numbered list') {

      expect(aiResponse).not.toMatch(
        /^\s*\d+[.)]/m
      );
    }

  });

}