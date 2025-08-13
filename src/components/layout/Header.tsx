import { Button } from '../ui/Button'
import { ThemeToggle } from '../ui/ThemeToggle'

type HeaderProps = {
  onOpenModel: () => void
  onOpenControls: () => void
  onDownload: () => void
}

export function Header({ onOpenModel, onOpenControls, onDownload }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10">
      <div className="pointer-events-none absolute inset-0 h-28 bg-gradient-to-b from-brand-500/20 to-transparent blur-3xl -z-10" />
      <div className="border-b border-gray-200 dark:border-gray-800 bg-white/70 dark:bg-gray-900/70 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-brand-600 text-white grid place-items-center font-semibold">AI</div>
            <div>
              <h1 className="text-base font-semibold leading-none">AI UI Mashup</h1>
              <p className="text-[11px] text-gray-500 leading-none mt-1 hidden sm:block">React + TypeScript + Tailwind</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button className="lg:hidden" variant="secondary" onClick={onOpenModel} aria-label="Open model selector">Model</Button>
            <Button className="lg:hidden" variant="secondary" onClick={onOpenControls} aria-label="Open controls">Controls</Button>
            <ThemeToggle />
            <Button className="hidden sm:inline-flex" variant="secondary" onClick={onDownload} aria-label="Download session as JSON">Download</Button>
          </div>
        </div>
      </div>
    </header>
  )
}

