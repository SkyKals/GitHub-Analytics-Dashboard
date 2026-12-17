import Button from '../../../components/atoms/Button/Button'
import type { ReactElement } from 'react'

type ChartType = 'bar' | 'pie'

type ChartTypeToggleProps = {
  value: ChartType
  onChange: (type: ChartType) => void
}

export default function ChartTypeToggle({ value, onChange }: ChartTypeToggleProps): ReactElement {
  return (
    <div role="group" className="ui-actions" aria-label="Тип графіка">
      {(['bar', 'pie'] as const).map(type => (
        <Button
          key={type}
          variant={value === type ? 'primary' : 'secondary'}
          aria-pressed={value === type}
          onClick={() => onChange(type)}
        >
          {type === 'bar' ? 'Стовпчики' : 'Кругова'}
        </Button>
      ))}
    </div>
  )
}
