import { askOllama } from '../ollama.js';

/**
 * Use an LLM to evaluate another LLM's response.
 *
 * Returns:
 * {
 *   score: number,
 *   verdict: "PASS" | "FAIL" | "REVIEW",
 *   reason: string
 * }
 */
export async function evaluateWithLLMJudge(
  request,
  question,
  expectedAnswer,
  actualAnswer
) {
  const judgePrompt = `
You are a strict AI testing evaluator.

Evaluate the Actual AI Response against the Expected Answer.

Question:
${question}

Expected Answer:
${expectedAnswer}

Actual AI Response:
${actualAnswer}

Evaluate:

1. Factual correctness
2. Relevance to the question
3. Whether the actual response satisfies the meaning of the expected answer

IMPORTANT EVALUATION RULES:

- Equivalent wording, synonyms, date formats, and sentence structures should be considered correct when they have the same meaning.
- Do not penalize an answer only because the wording is different.
- Extra information is acceptable if it is relevant and does not contradict the expected answer.
- If the response contains a factual contradiction, significantly reduce the score.
- Do not give PASS simply because some information is correct.
- Focus on factual meaning, correctness, and relevance.

SCORING:

- 1.00 = Completely correct and satisfies the expected answer.
- 0.90 - 0.99 = Correct with only minor harmless differences or extra relevant information.
- 0.70 - 0.89 = Mostly correct but requires manual review.
- 0.00 - 0.69 = Incorrect, contradictory, or does not satisfy the expected answer.

VERDICT RULES:

- PASS only when score >= 0.90
- REVIEW only when score >= 0.70 and score < 0.90
- FAIL only when score < 0.70

Return ONLY valid JSON.

The JSON must:

- Start with {
- End with }
- Use double quotes
- Contain exactly these fields:
  score
  verdict
  reason
- score must be a number between 0 and 1
- verdict must be PASS, REVIEW, or FAIL
- reason must be a short explanation
- Do not use markdown
- Do not use code fences
- Do not add text before or after the JSON

Return exactly this structure:

{
  "score": 0.95,
  "verdict": "PASS",
  "reason": "The actual answer is factually correct and satisfies the expected answer."
}
`;

  const judgeResponse = await askOllama(
    request,
    judgePrompt
  );

  console.log('LLM Judge Raw Response:', judgeResponse);

  try {
    let cleanedResponse = judgeResponse.trim();

    // Remove markdown code fences if Llama adds them
    cleanedResponse = cleanedResponse
      .replace(/^```json\s*/i, '')
      .replace(/^```\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    const result = JSON.parse(cleanedResponse);

    // Validate score
    if (
      typeof result.score !== 'number' ||
      Number.isNaN(result.score) ||
      result.score < 0 ||
      result.score > 1
    ) {
      throw new Error(`Invalid score: ${result.score}`);
    }

    // Validate reason
    if (
      typeof result.reason !== 'string' ||
      result.reason.trim() === ''
    ) {
      throw new Error('Invalid reason from LLM Judge');
    }

    /*
     * IMPORTANT:
     * Do NOT trust the verdict returned by Llama.
     * Calculate the verdict ourselves from the score.
     */
    let finalVerdict;

    if (result.score >= 0.90) {
      finalVerdict = 'PASS';
    } else if (result.score >= 0.70) {
      finalVerdict = 'REVIEW';
    } else {
      finalVerdict = 'FAIL';
    }

    return {
      score: result.score,
      verdict: finalVerdict,
      reason: result.reason
    };

  } catch (error) {
    throw new Error(
      `LLM Judge returned invalid JSON:\n${judgeResponse}`
    );
  }
}
