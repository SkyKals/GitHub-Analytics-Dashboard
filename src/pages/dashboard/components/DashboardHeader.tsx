import { GitBranch } from 'lucide-react'
import Card from '../../../components/molecules/Card/Card'

export default function DashboardHeader() {
  return (
    <Card>
      <h1 className="ui-title ui-actions"><GitBranch aria-hidden="true" />Аналітика GitHub</h1>
      <p className="ui-description">До 100 публічних репозиторіїв організації github. Показники розраховано за результатами пошуку.</p>
    </Card>
  )
}
