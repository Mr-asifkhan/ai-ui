import { type PropsWithChildren, useEffect } from 'react'

type BottomSheetProps = PropsWithChildren<{
  open: boolean
  title?: string
  onClose: () => void
}>

export function BottomSheet({ open, title, onClose, children }: BottomSheetProps) {
  if (!open) return null
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 max-h-[85vh] rounded-t-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-soft p-4 overflow-y-auto" role="dialog" aria-modal="true" aria-label={title}>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium">{title}</h3>
          <button className="focus-ring rounded-md px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800" aria-label="Close" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  )
}

