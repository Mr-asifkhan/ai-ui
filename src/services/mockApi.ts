export type GenerateArgs = {
  modelLabel: string
  temperature: number
  maxTokens: number
  prompt: string
}

export async function generateMockResponse({ modelLabel, temperature, maxTokens, prompt }: GenerateArgs) {
  // simulate variable latency and occasional errors
  const delay = 400 + Math.random() * 900
  await new Promise((r) => setTimeout(r, delay))
  if (Math.random() < 0.05) {
    throw new Error('Transient network error')
  }
  const text = `Model: ${modelLabel}\nTemp: ${temperature}\nMax Tokens: ${maxTokens}\n---\n${prompt || '(empty prompt)'}\n\n[Mocked response for demo]`
  return text
}

