import Card from '../../components/molecules/Card/Card'
import Badge from '../../components/atoms/Badge/Badge'
import { useState } from 'react'
import EmptyState from '../../components/feedback/EmptyState'
import ErrorState from '../../components/feedback/ErrorState'
import LoadingState from '../../components/feedback/LoadingState'
import Counter from '../../components/widgets/Counter'
import RepositoryAnalytics from '../../features/analytics/components/RepositoryAnalytics'
import RepositoryFilters from '../../features/repositories/components/filters/RepositoryFilters'
import RepositoryTable from '../../features/repositories/components/table/RepositoryTable'
import { getRepositoryQueryKey } from '../../features/repositories/api/buildRepositorySearchUrl'
import { GitHubRepositoryError } from '../../features/repositories/api/fetchOrganizationRepositories'
import useRepositories from '../../features/repositories/hooks/useRepositories'
import { useRepositoryQueryParams } from '../../features/repositories/hooks/useRepositoryFilters'
import { getRepositoryCount, getTotalForks, getTotalStars } from '../../features/repositories/model/selectors'
import { sortRepositories, type RepositorySort } from '../../features/repositories/model/sortRepositories'
import useDebounce from '../../hooks/useDebounce'
import DashboardHeader from './components/DashboardHeader'
import RepositoryKpis from './components/RepositoryKpis'
import { getDashboardRequestState } from './requestState'

function getErrorMessage(error: GitHubRepositoryError): string {
  if (error.rateLimitKind === 'primary') return 'Вичерпано основний ліміт запитів GitHub API.'
  if (error.rateLimitKind === 'secondary') return 'Досягнуто вторинного ліміту запитів GitHub API.'
  if (error.kind === 'http') return `Не вдалося завантажити репозиторії (HTTP ${error.status ?? 'невідома помилка'}).`
  if (error.kind === 'invalid-response') return 'Не вдалося обробити відповідь GitHub.'
  return 'Не вдалося завантажити репозиторії через мережеву помилку.'
}

function getRetryAt(error: GitHubRepositoryError): Date | undefined {
  if (error.rateLimitKind === 'primary') return error.rateLimitResetAt
  if (error.rateLimitKind !== 'secondary') return undefined
  if (error.retryAfterSeconds !== undefined) return new Date(Date.now() + error.retryAfterSeconds * 1000)
  return error.rateLimitResetAt
}

export default function DashboardPage() {
  const params = useRepositoryQueryParams()
  const queryKey = params === null ? null : getRepositoryQueryKey(params)
  const debouncedQueryKey = useDebounce(queryKey)
  const debouncedParams = params !== null && queryKey === debouncedQueryKey ? params : null
  const { data, error, retry, incompleteResults, status } = useRepositories(debouncedParams)
  const [sort, setSort] = useState<RepositorySort>({ field: 'name', direction: 'asc' })

  const requestState = getDashboardRequestState({ valid: params !== null, debouncing: queryKey !== debouncedQueryKey, status, count: data.length })
  const visibleRepositories = sortRepositories(data, sort)
  const totalStars = getTotalStars(data)
  const totalForks = getTotalForks(data)
  const repositoryCount = getRepositoryCount(data)

  return (
    <>
      <DashboardHeader />
      <RepositoryFilters />

      {(requestState === 'debouncing' || requestState === 'loading') && <LoadingState />}
      {requestState === 'error' && error && <ErrorState message={getErrorMessage(error)} retryAt={getRetryAt(error)} onRetry={retry} />}
      {(requestState === 'empty' || requestState === 'success') && <RepositoryKpis totalStars={totalStars} totalForks={totalForks} repositoryCount={repositoryCount} />}
      {requestState === 'success' && incompleteResults && <div role="status"><Badge variant="warning">GitHub повернув неповну вибірку; показники й графік обчислено за отриманими даними.</Badge></div>}
      {(requestState === 'empty' || requestState === 'success') && <RepositoryAnalytics repositories={data} />}
      {requestState === 'empty' && <EmptyState message="За заданими фільтрами репозиторіїв не знайдено." />}
      {requestState === 'success' && (
        <Card className="ui-stack">
          <div>
            <h2 className="ui-heading">Публічні репозиторії</h2>
            <p className="ui-description">Сортування не змінює параметри пошуку або показники.</p>
          </div>
          <RepositoryTable repositories={visibleRepositories} sort={sort} onSortChange={setSort} />
        </Card>
      )}

      <Counter initialValue={0} />
    </>
  )
}
