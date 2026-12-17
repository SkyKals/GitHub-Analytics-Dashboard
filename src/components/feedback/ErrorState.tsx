import Button from '../atoms/Button/Button'
import Card from '../molecules/Card/Card'

type ErrorStateProps = {
  title?: string
  message: string
  retryAt?: Date
  onRetry?: () => void
}

function formatRetryAt(retryAt: Date | undefined): string | undefined {
  if (!retryAt) return undefined
  return retryAt.toLocaleTimeString('uk-UA', { hour: '2-digit', minute: '2-digit' })
}

export default function ErrorState({ title, message, retryAt, onRetry }: ErrorStateProps) {
  const formattedRetryAt = formatRetryAt(retryAt)

  return (
    <Card role="alert" className="ui-stack ui-error">
      {title && <h1 className="ui-title">{title}</h1>}
      <p>{message}</p>
      {formattedRetryAt && <p>Наступна спроба після {formattedRetryAt}.</p>}
      {onRetry && <div><Button variant="danger" onClick={onRetry}>Спробувати ще раз</Button></div>}
    </Card>
  )
}
