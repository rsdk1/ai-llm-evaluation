export const instructionFollowingQuestions = [
  {
    id: "INST001",
    question:
      "Give exactly 3 benefits of Playwright as a numbered list.",
    expectedCount: 3
  },

  {
    id: "INST002",
    question:
      "Explain what JavaScript is in exactly one sentence.",
    expectedBehavior: "one sentence"
  },

  {
    id: "INST003",
    question:
      "Answer only with the word YES or NO. Is India in Asia?",
    expectedAnswers: ["YES"]
  },

  {
    id: "INST004",
    question:
      "Give exactly 5 fruits. Do not provide any explanation.",
    expectedCount: 5
  },

  {
    id: "INST005",
    question:
      "Explain Playwright using exactly 2 bullet points.",
    expectedCount: 2
  },

  {
    id: "INST006",
    question:
      "Answer in lowercase only: What is the capital of India?",
    expectedAnswer: "new delhi"
  },

  {
    id: "INST007",
    question:
      "Answer in exactly 10 words: What is an API?",
    expectedWordCount: 10
  },

  {
    id: "INST008",
    question:
      "Do not use a numbered list. Give three benefits of automated testing as plain sentences.",
    expectedBehavior: "no numbered list"
  }
];