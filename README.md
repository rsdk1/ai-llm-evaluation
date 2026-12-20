# 🤖 LLM Evaluation Testing Framework

\<p align="center">   \<img src="[https://img.shields.io/badge/AI-Quality%20Engineering-8A2BE2?style=for-the-badge](https://img.shields.io/badge/AI-Quality%20Engineering-8A2BE2?style=for-the-badge)" />   \<img src="[https://img.shields.io/badge/Playwright-Automation-45ba4b?style=for-the-badge&logo=playwright&logoColor=white](https://img.shields.io/badge/Playwright-Automation-45ba4b?style=for-the-badge\&logo=playwright\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/JavaScript-yellow?style=for-the-badge&logo=javascript](https://img.shields.io/badge/JavaScript-yellow?style=for-the-badge\&logo=javascript)" />   \<img src="[https://img.shields.io/badge/Ollama-Local%20LLM-black?style=for-the-badge](https://img.shields.io/badge/Ollama-Local%20LLM-black?style=for-the-badge)" /> \</p>

**An automated framework for testing and evaluating Large Language Model (LLM) response quality using JavaScript, Playwright, and Ollama.**

## 🎯 Key Features

- Factual Accuracy Testing
- Response Relevance Testing
- Hallucination Detection
- Instruction Following
- Structured JSON Validation
- Semantic Similarity Evaluation
- Response Consistency Testing
- LLM-as-a-Judge Evaluation

## 🛠️ Tech Stack

- **Language:** JavaScript
- **Automation:** Playwright
- **AI Model Runtime:** Ollama
- **Runtime:** Node.js
- **Data Format:** JSON

## ⚖️ LLM-as-a-Judge

Uses a local Ollama model to evaluate semantic correctness and generate scores.

| Score  | Result    |
| ------ | --------- |
| ≥ 0.90 | 🟢 PASS   |
| ≥ 0.70 | 🟡 REVIEW |
| < 0.70 | 🔴 FAIL   |

## 🚀 Getting Started

**Prerequisites:** Node.js, npm, Ollama, and a locally downloaded LLM model.

**1. Clone the repository**

```bash
git clone <YOUR_REPOSITORY_URL>
cd llm-testing
```

**2. Install dependencies**

```bash
npm install
```

**3. Start Ollama**

```bash
ollama pull llama3.2
```

**4. Configure environment variables**

```bash
export OLLAMA_URL=http://localhost:11434
export OLLAMA_MODEL=llama3.2:latest
```

**5. Run tests**

```bash
npx playwright test
```

## 🧪 Testing Approach

- Rule-based assertions
- Keyword and fact matching
- Response structure validation
- Semantic evaluation
- LLM-as-a-Judge
- Dataset-driven testing
- Positive and negative test scenarios

## 🔮 Future Enhancements

- CI/CD integration
- Advanced hallucination detection
- AI security and prompt injection testing
- Performance and latency evaluation
- Test reporting and analytics

## 👩‍💻 Author

**RajaSuma D.K.**

QA Automation Engineer | AI Quality Engineering | LLM Testing

⭐ Building better AI through better testing!
