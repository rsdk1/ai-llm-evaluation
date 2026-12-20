# 🤖 LLM Evaluation Testing Framework

<p align="center">
  <img src="https://img.shields.io/badge/AI-Quality%20Engineering-8A2BE2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Playwright-Automation-45ba4b?style=for-the-badge&logo=playwright&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-yellow?style=for-the-badge&logo=javascript" />
  <img src="https://img.shields.io/badge/Ollama-Local%20LLM-black?style=for-the-badge" />
</p>

<p align="center">
  <b>Automated testing and evaluation of Large Language Model (LLM) response quality using JavaScript, Playwright, and Ollama.</b>
</p>

---

## 🎯 Key Features

- ✅ Factual Accuracy Testing
- 🔍 Response Relevance Testing
- 🛡️ Hallucination Detection
- 📋 Instruction Following
- 📦 Structured JSON Validation
- 🧠 Semantic Similarity Evaluation
- 🔄 Response Consistency Testing
- ⚖️ LLM-as-a-Judge Evaluation

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Playwright | Test automation |
| Ollama | Local LLM execution |
| Node.js | Runtime environment |
| JSON | Test datasets and structured responses |

## ⚖️ LLM-as-a-Judge

Uses a local Ollama model to evaluate response quality and semantic correctness.

| Score | Result |
|---|---|
| ≥ 0.90 | 🟢 PASS |
| ≥ 0.70 | 🟡 REVIEW |
| < 0.70 | 🔴 FAIL |

## 🚀 Getting Started

**Prerequisites:** Node.js, npm, Ollama, and a locally downloaded LLM model.

**1. Clone the repository**

```bash
git clone https://github.com/rsdk1/ai-llm-evaluation.git
cd ai-testing
```

**2. Install dependencies**

```bash
npm install
```

**3. Download an Ollama model**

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

---

## 👩‍💻 Author

**RajaSuma D.K.**

QA Automation Engineer | AI Quality Engineering | LLM Testing

⭐ *Building better AI through better testing!*

