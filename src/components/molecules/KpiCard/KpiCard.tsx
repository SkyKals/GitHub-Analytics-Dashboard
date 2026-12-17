import type { ReactNode } from 'react'
import Card, { type CardProps } from '../Card/Card'

export type KpiCardProps = {
  title: string
  value: number | string
  icon?: ReactNode
  variant?: CardProps['variant']
}

export default function KpiCard({ title, value, icon, variant }: KpiCardProps) {
  return (
    <Card variant={variant}>
      <div className="ui-row">
        <h2 className="ui-kpi-title">{title}</h2>
        {icon && <span className="ui-kpi-icon" aria-hidden="true">{icon}</span>}
      </div>
      <p className="ui-kpi-value">{typeof value === 'number' ? value.toLocaleString('uk-UA') : value}</p>
    </Card>
  )
}
