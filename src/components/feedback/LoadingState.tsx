import Card from '../molecules/Card/Card'
import Spinner from '../atoms/Spinner/Spinner'

export default function LoadingState() {
  return (
    <Card className="ui-actions" variant="flat">
      <Spinner />
      <span aria-hidden="true">Завантаження…</span>
    </Card>
  )
}
