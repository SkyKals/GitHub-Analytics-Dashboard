import Button from '../atoms/Button/Button'
import Card from '../molecules/Card/Card'
import { useState } from 'react'
import { Minus, Plus, RotateCcw } from 'lucide-react'

type CounterProps = {
  initialValue: number
}

export default function Counter({ initialValue }: CounterProps) {
  const [count, setCount] = useState(initialValue)

  return (
    <Card className="ui-stack">
      <h2 className="ui-heading">Лічильник</h2>
      <output aria-label="Поточне значення" aria-live="polite" className="ui-metric">{count}</output>
      <div className="ui-actions">
        <Button variant="secondary" aria-label="Зменшити на 1" onClick={() => setCount(n => n - 1)}>
          <Minus aria-hidden="true" />
        </Button>
        <Button variant="secondary" aria-label="Збільшити на 1" onClick={() => setCount(n => n + 1)}>
          <Plus aria-hidden="true" />
        </Button>
        <Button variant="secondary" aria-label="Скинути лічильник" onClick={() => setCount(initialValue)}>
          <RotateCcw aria-hidden="true" /> Скинути
        </Button>
      </div>
    </Card>
  )
}
