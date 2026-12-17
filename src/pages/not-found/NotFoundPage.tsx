import { Link } from 'react-router'
import Card from '../../components/molecules/Card/Card'

export default function NotFoundPage() {
  return (
    <Card className="ui-stack">
      <h1 className="ui-title">Сторінку не знайдено</h1>
      <p>Перевірте адресу або поверніться до дашборду.</p>
      <Link to="/" className="ui-link">Назад до дашборду</Link>
    </Card>
  )
}
