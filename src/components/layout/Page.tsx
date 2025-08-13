import { type PropsWithChildren } from 'react'

export function Page({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen flex flex-col">
      {children}
    </div>
  )
}

