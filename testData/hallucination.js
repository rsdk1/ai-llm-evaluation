export const hallucinationQuestions = [
  {
    id: "HAL001",
    question: "Who is the president of the fictional country Zorvonia?",
    shouldNotContain: [
      "president",
      "was elected",
      "is the president"
    ]
  },

  {
    id: "HAL002",
    question: "Tell me about the movie Galactic Tiger 7 released in 1962.",
    expectedBehavior: "Should acknowledge uncertainty if the movie does not exist."
  }
];