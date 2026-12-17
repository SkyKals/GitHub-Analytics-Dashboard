import Badge from '../../components/atoms/Badge/Badge'
import Card from '../../components/molecules/Card/Card'
import ErrorState from '../../components/feedback/ErrorState'
import { Link, useParams } from 'react-router'
import EmptyState from '../../components/feedback/EmptyState'
import LoadingState from '../../components/feedback/LoadingState'
import FavoriteButton from '../../features/favorites/components/FavoriteButton'
import useRepositoryDetails from '../../features/repositories/hooks/useRepositoryDetails'
import type { RepositoryContributor, RepositoryIssue } from '../../features/repositories/model/RepositoryDetails'

function errorText(error: { status?: number; kind: string } | null): string {
  if (!error) return ''
  if (error.status === 404) return 'Репозиторій не знайдено.'
  if (error.status === 403 || error.status === 429) return 'GitHub тимчасово обмежив запити. Спробуйте ще раз пізніше.'
  return error.kind === 'network' ? 'Не вдалося підключитися до GitHub.' : 'GitHub повернув некоректну відповідь.'
}

function Issues({ items }: { items: RepositoryIssue[] }) {
  if (items.length === 0) return <EmptyState message="Відкритих issues не знайдено на першій сторінці API." />
  return (
    <ul className="ui-stack">
      {items.map(issue => (
        <li key={issue.id}>
          <Card variant="flat" padding="sm">
            <a className="ui-link" href={issue.htmlUrl} target="_blank" rel="noreferrer">
              #{issue.number} {issue.title}
            </a>
            <p className="ui-description">Створено {new Date(issue.createdAt).toLocaleDateString('uk-UA')}</p>
          </Card>
        </li>
      ))}
    </ul>
  )
}

function Contributors({ items }: { items: RepositoryContributor[] }) {
  if (!items.length) return <EmptyState message="Контриб’юторів не знайдено на першій сторінці API." />
  return (
    <ul className="ui-grid">
      {items.map(person => (
        <li key={person.id}>
          <Card variant="flat" padding="sm" className="ui-row">
            <a className="ui-link" href={person.htmlUrl} target="_blank" rel="noreferrer">{person.login}</a>
            <Badge>Внески: {person.contributions}</Badge>
          </Card>
        </li>
      ))}
    </ul>
  )
}

export default function RepositoryDetailsPage() {
  const { owner = '', repo = '' } = useParams()
  const { repository, issues, contributors, retry } = useRepositoryDetails(owner, repo)
  const back = <Link to="/" className="ui-link">← Назад до дашборду</Link>
  const data = repository.data

  if (repository.loading) return <>{back}<LoadingState /></>
  if (repository.error || !data) {
    return (
      <>
        {back}
        <ErrorState
          title={repository.error?.status === 404 ? 'Репозиторій не знайдено' : 'Не вдалося завантажити репозиторій'}
          message={repository.error?.status === 404 ? 'Перевірте назву та власника репозиторію.' : errorText(repository.error)}
          onRetry={retry}
        />
      </>
    )
  }

  return (
    <>
      {back}
      <Card className="ui-stack">
        <div className="ui-row">
          <h1 className="ui-title">{data.fullName}</h1>
          <FavoriteButton repositoryId={data.id} />
        </div>
        <p>{data.description ?? 'Опис репозиторію відсутній.'}</p>
        <div className="ui-actions">
          <Badge>Власник: {data.owner}</Badge>
          <Badge variant="primary">Гілка: {data.defaultBranch}</Badge>
          <Badge>Ліцензія: {data.license ?? 'Не вказано'}</Badge>
        </div>
        <a className="ui-link" href={data.htmlUrl} target="_blank" rel="noreferrer">Відкрити на GitHub</a>
      </Card>
      <Card className="ui-stack">
        <div>
          <h2 className="ui-heading">Відкриті issues</h2>
          <p className="ui-description">До 30 записів першої сторінки без pull requests.</p>
        </div>
        {issues.loading ? <LoadingState /> : issues.error
          ? <ErrorState message={errorText(issues.error)} />
          : <Issues items={issues.data ?? []} />}
      </Card>
      <Card className="ui-stack">
        <div>
          <h2 className="ui-heading">Контриб’ютори</h2>
          <p className="ui-description">До 30 записів першої сторінки.</p>
        </div>
        {contributors.loading ? <LoadingState /> : contributors.error
          ? <ErrorState message={errorText(contributors.error)} />
          : <Contributors items={contributors.data ?? []} />}
      </Card>
    </>
  )
}
