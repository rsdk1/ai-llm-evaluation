export const structuredOutputQuestions = [
  {
    id: "STRUCT001",
    question:
      'Return information about India as JSON with exactly these fields: "country", "capital", and "continent".',
    expectedFields: ["country", "capital", "continent"]
  },

  {
    id: "STRUCT002",
    question:
      'Return the following information as JSON: name = Virat Kohli, profession = Cricketer, country = India.',
    expectedFields: ["name", "profession", "country"]
  },

  {
    id: "STRUCT003",
    question:
      'Return exactly 3 programming languages as a JSON array. Do not include any explanation.',
    expectedType: "array",
    expectedCount: 3
  },

  {
    id: "STRUCT004",
    question:
      'Return this person information as JSON with fields "name", "age", and "country": Anushka Sharma, India.',
    expectedFields: ["name", "age", "country"]
  },

  {
    id: "STRUCT005",
    question:
      'Return a JSON object containing "answer" and "confidence". The answer should explain what Playwright is.',
    expectedFields: ["answer", "confidence"]
  }
];