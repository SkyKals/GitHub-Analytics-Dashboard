import type { ReactNode } from 'react'
import ThemeToggle from '../../features/theme/components/ThemeToggle'

type DashboardLayoutProps = {
  children: ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <main className="ui-page">
      <div className="ui-toolbar"><ThemeToggle /></div>
      {children}
    </main>
  )
}
