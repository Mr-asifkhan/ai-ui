import { useMemo, useState } from 'react'
import { useAppState } from './context/AppState'
import { Button } from './components/ui/Button'
import { Slider } from './components/ui/Slider'
import { ChatBubble } from './components/chat/ChatBubble'
import { generateMockResponse } from './services/mockApi'
import { Modal } from './components/ui/Modal'
import { BottomSheet } from './components/ui/BottomSheet'
import { MobileComposer } from './components/chat/MobileComposer'
import { Header as AppHeader } from './components/layout/Header'

// ThemeToggle is moved to components/ui/ThemeToggle and used by Header

function App() {
  const { models, modelId, setModelId, prompt, setPrompt, temperature, setTemperature, maxTokens, setMaxTokens } = useAppState()
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [controlsOpen, setControlsOpen] = useState(false)
  const [modelSheetOpen, setModelSheetOpen] = useState(false)

  const selectedModelLabel = useMemo(() => models.find(m => m.id === modelId)?.label ?? modelId, [models, modelId])

  async function runMockApi() {
    setLoading(true)
    setError(null)
    try {
      const echoed = await generateMockResponse({ modelLabel: selectedModelLabel, temperature, maxTokens, prompt })
      setMessages((prev) => [...prev, { role: 'assistant', content: echoed }])
    } catch (e) {
      setError('Failed to fetch from mock API')
    } finally {
      setLoading(false)
    }
  }

  function handleSend() {
    if (!prompt.trim()) return
    setMessages((prev) => [...prev, { role: 'user', content: prompt }])
    void runMockApi()
  }

  function handleSaveTemplate() {
    const templates = JSON.parse(localStorage.getItem('promptTemplates') || '[]') as string[]
    const updated = Array.from(new Set([prompt, ...templates])).slice(0, 10)
    localStorage.setItem('promptTemplates', JSON.stringify(updated))
  }

  function handleLoadTemplate(t: string) {
    setPrompt(t)
  }

  function handleDownloadJSON() {
    const data = { modelId, prompt, temperature, maxTokens, messages }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'chat.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  const templates = ((): string[] => {
    try { return JSON.parse(localStorage.getItem('promptTemplates') || '[]') as string[] } catch { return [] }
  })()

  const SidebarContent = (
    <>
      <section aria-labelledby="model-label" className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-soft">
        <h2 id="model-label" className="text-sm font-medium mb-2">Model</h2>
        <label className="sr-only" htmlFor="model-select">Select model</label>
        <select
          id="model-select"
          className="focus-ring w-full rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm"
          value={modelId}
          onChange={(e) => setModelId(e.target.value)}
          aria-label="Model selector"
        >
          {models.map((m) => (
            <option key={m.id} value={m.id}>{m.label}</option>
          ))}
        </select>
      </section>

      <section aria-labelledby="params-label" className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-soft">
        <h2 id="params-label" className="text-sm font-medium mb-3">Parameters</h2>
        <div className="space-y-4">
          <Slider id="temperature" label={`Temperature`} min={0} max={1} step={0.01} value={temperature} onChange={(e) => setTemperature(parseFloat(e.target.value))} />
          <Slider id="maxTokens" label={`Max Tokens`} min={16} max={2048} step={16} value={maxTokens} onChange={(e) => setMaxTokens(parseInt(e.target.value))} />
      </div>
      </section>

      <section aria-labelledby="templates-label" className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-soft">
        <h2 id="templates-label" className="text-sm font-medium mb-3">Prompt Templates</h2>
        <div className="flex gap-2 mb-3">
          <Button className="w-full sm:w-auto" onClick={handleSaveTemplate}>Save</Button>
          <Button className="w-full sm:w-auto" variant="secondary" onClick={() => localStorage.removeItem('promptTemplates')}>Clear</Button>
      </div>
        <ul className="space-y-2 max-h-60 overflow-auto" aria-label="Saved templates">
          {templates.length === 0 && (
            <li className="text-xs text-gray-500">No templates saved yet.</li>
          )}
          {templates.map((t, i) => (
            <li key={i}>
              <Button className="w-full text-left truncate" variant="secondary" onClick={() => handleLoadTemplate(t)} title={t}>{t}</Button>
            </li>
          ))}
        </ul>
      </section>
    </>
  )

  return (
    <div className="h-dvh min-h-screen flex flex-col">
      <AppHeader
        onOpenModel={() => setModelSheetOpen(true)}
        onOpenControls={() => setControlsOpen(true)}
        onDownload={handleDownloadJSON}
      />

      <main className="flex-1 overflow-auto min-h-0 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 pb-24 lg:py-6 grid gap-4 lg:gap-6 lg:grid-cols-[18rem_1fr]">
        <aside className="space-y-4 hidden lg:block">
          {SidebarContent}
        </aside>

        <section className="flex flex-col gap-4 min-w-0 min-h-0">
          <div className="p-4 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-soft">
            <div className="hidden lg:block">
              <label htmlFor="prompt" className="text-sm font-medium">Prompt</label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Type your prompt..."
                className="focus-ring mt-2 w-full min-h-40 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 px-3 py-2 text-sm resize-y"
                aria-label="Prompt editor"
              />
              <div className="mt-3 flex items-center gap-2">
                <Button onClick={handleSend} disabled={loading || !prompt.trim()}>
                  {loading ? 'Generating…' : 'Run'}
                </Button>
                <Button variant="secondary" onClick={() => setPrompt('')}>Clear</Button>
                {error && <span role="alert" className="text-xs text-red-600">{error}</span>}
              </div>
            </div>
          </div>

          <div className="p-0 lg:p-4 rounded-lg lg:border lg:border-gray-200 lg:dark:border-gray-800 bg-transparent lg:bg-white lg:dark:bg-gray-900 lg:shadow-soft flex-1 min-h-0 overflow-auto">
            <div className="sr-only lg:not-sr-only lg:text-sm lg:font-medium lg:mb-3 lg:px-4">Chat</div>
            <div className="flex flex-col gap-3 px-3 pt-3 pb-2" role="log" aria-live="polite" aria-relevant="additions">
              {messages.length === 0 && (
                <p className="text-sm text-gray-500">No messages yet. Your outputs will appear here.</p>
              )}
              {messages.map((m, i) => (
                <ChatBubble key={i} role={m.role} content={m.content} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="hidden lg:block border-t border-gray-200 dark:border-gray-800 py-4 text-center text-xs text-gray-500">
        Built with React, TypeScript, and Tailwind.
      </footer>

      <Modal open={controlsOpen} onClose={() => setControlsOpen(false)} title="Controls">
        <div className="space-y-4">
          {SidebarContent}
        </div>
      </Modal>

      <BottomSheet open={modelSheetOpen} onClose={() => setModelSheetOpen(false)} title="Select Model">
        <fieldset className="space-y-2">
          <legend className="sr-only">Models</legend>
          {models.map((m) => (
            <label key={m.id} className="flex items-center gap-3 p-2 rounded-md border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
              <input
                type="radio"
                name="model"
                value={m.id}
                checked={modelId === m.id}
                onChange={() => setModelId(m.id)}
                className="accent-brand-600"
              />
              <span className="text-sm">{m.label}</span>
            </label>
          ))}
        </fieldset>
        <div className="mt-4">
          <Button className="w-full" onClick={() => setModelSheetOpen(false)}>Done</Button>
        </div>
      </BottomSheet>

      <MobileComposer value={prompt} onChange={setPrompt} onSend={handleSend} disabled={loading || !prompt.trim()} />
    </div>
  )
}

export default App
