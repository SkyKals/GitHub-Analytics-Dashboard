import Card from '../../../components/molecules/Card/Card'
import type { ReactElement } from 'react'
import type { GitHubRepository } from '../../repositories/model/GitHubRepository'
import { useDashboardStore } from '../../../store/useDashboardStore'
import ChartTypeToggle from './ChartTypeToggle'
import LanguageChart from './LanguageChart'
import { groupRepositoriesByLanguage } from '../model/groupRepositoriesByLanguage'

type RepositoryAnalyticsProps = {
  repositories: readonly GitHubRepository[]
}

export default function RepositoryAnalytics({ repositories }: RepositoryAnalyticsProps): ReactElement {
  const chartType = useDashboardStore((state) => state.chartType)
  const setChartType = useDashboardStore((state) => state.setChartType)
  const data = groupRepositoriesByLanguage(repositories)

  return (
    <Card role="region" aria-label="Аналітика мов" className="ui-stack">
      <div className="ui-row">
        <h2 className="ui-heading">Мови репозиторіїв</h2>
        <ChartTypeToggle value={chartType} onChange={setChartType} />
      </div>
      <LanguageChart data={data} type={chartType} />
    </Card>
  )
}
