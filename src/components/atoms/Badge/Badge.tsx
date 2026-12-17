import type { ReactNode } from 'react'

export type BadgeProps = {
  variant?: 'neutral' | 'primary' | 'warning' | 'danger'
  children: ReactNode
}

export default function Badge({ variant = 'neutral', children }: BadgeProps) {
  return <span className="ui-badge" data-variant={variant}>{children}</span>
}
