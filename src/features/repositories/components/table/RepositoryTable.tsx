import DataTable, { type Column } from '../../../../components/organisms/DataTable/DataTable'
import Badge from '../../../../components/atoms/Badge/Badge'
import type { GitHubRepository } from '../../model/GitHubRepository'
import { Link } from 'react-router'
import FavoriteButton from '../../../favorites/components/FavoriteButton'
import type { RepositorySort, RepositorySortField } from '../../model/sortRepositories'

type RepositoryTableProps = {
  repositories: readonly GitHubRepository[]
  sort: RepositorySort
  onSortChange: (sort: RepositorySort) => void
}

const columns: Column<GitHubRepository, RepositorySortField>[] = [
  {
    id: 'name', label: 'Назва', sortField: 'name', rowHeader: true,
    render: repository => (
      <Link className="ui-link" to={`/repository/${repository.fullName}`}>{repository.fullName}</Link>
    ),
  },
  { id: 'language', label: 'Мова', render: row => <Badge>{row.language}</Badge> },
  { id: 'stars', label: 'Зірки', sortField: 'stars', render: row => row.stars },
  { id: 'forks', label: 'Форки', render: row => row.forks },
  { id: 'id', label: 'ID', render: row => row.id },
  { id: 'favorite', label: 'Обране', render: row => <FavoriteButton repositoryId={row.id} /> },
]

export default function RepositoryTable({ repositories, sort, onSortChange }: RepositoryTableProps) {
  return (
    <DataTable
      caption="Публічні репозиторії GitHub"
      columns={columns}
      rows={repositories}
      getRowKey={row => row.id}
      sort={sort}
      onSortChange={onSortChange}
    />
  )
}
