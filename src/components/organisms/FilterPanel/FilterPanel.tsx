import type { ReactNode } from 'react'
import Card from '../../molecules/Card/Card'

export type FilterPanelProps = {
  title: string
  description?: string
  actions?: ReactNode
  layout?: 'grid' | 'stack'
  children: ReactNode
}

export default function FilterPanel({ title, description, actions, layout = 'grid', children }: FilterPanelProps) {
  return (
    <Card role="region" aria-label={title}>
      <div className="ui-row">
        <div>
          <h2 className="ui-heading">{title}</h2>
          {description && <p className="ui-description">{description}</p>}
        </div>
        {actions}
      </div>
      <div className="ui-fields" data-layout={layout}>{children}</div>
    </Card>
  )
}
