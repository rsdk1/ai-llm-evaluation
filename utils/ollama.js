import 'dotenv/config';

export async function askOllama(request, prompt) {
  const response = await request.post(
    `${process.env.OLLAMA_URL}/api/generate`,
    {
      data: {
        model: process.env.OLLAMA_MODEL,
        prompt: prompt,
        stream: false
      }
    }
  );

  if (!response.ok()) {
    throw new Error(
      `Ollama API failed: ${response.status()} ${await response.text()}`
    );
  }

  const data = await response.json();

  return data.response;
}