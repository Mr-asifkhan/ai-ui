import { createContext, useContext, useMemo } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export type ModelOption = { id: string; label: string }
export type ChatMessage = { role: 'user' | 'assistant'; content: string }

const DEFAULT_MODELS: ModelOption[] = [
  { id: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
  { id: 'gpt-4', label: 'GPT-4' },
  { id: 'claude-3-opus', label: 'Claude 3 Opus' },
  { id: 'mixtral-8x7b', label: 'Mixtral 8x7B' },
]

type AppStateValue = {
  models: ModelOption[]
  modelId: string
  setModelId: (id: string) => void
  prompt: string
  setPrompt: (v: string) => void
  temperature: number
  setTemperature: (v: number) => void
  maxTokens: number
  setMaxTokens: (v: number) => void
}

const AppStateContext = createContext<AppStateValue | null>(null)

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [modelId, setModelId] = useLocalStorage('model', DEFAULT_MODELS[0].id)
  const [prompt, setPrompt] = useLocalStorage('prompt', '')
  const [temperature, setTemperature] = useLocalStorage('temperature', 0.7)
  const [maxTokens, setMaxTokens] = useLocalStorage('maxTokens', 256)

  const value: AppStateValue = useMemo(() => ({
    models: DEFAULT_MODELS,
    modelId,
    setModelId,
    prompt,
    setPrompt,
    temperature,
    setTemperature,
    maxTokens,
    setMaxTokens,
  }), [modelId, prompt, temperature, maxTokens])

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
}

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}

