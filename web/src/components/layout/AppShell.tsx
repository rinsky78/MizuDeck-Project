import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'

interface Props {
  watchlistCount: number
  children: ReactNode
}

export function AppShell({ watchlistCount, children }: Props) {
  return (
    <div className="app">
      <Sidebar watchlistCount={watchlistCount} />
      <main className="main">{children}</main>
    </div>
  )
}
