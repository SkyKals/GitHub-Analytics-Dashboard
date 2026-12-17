import { BookOpen, GitFork, Star } from 'lucide-react'
import KpiCard from '../../../components/molecules/KpiCard/KpiCard'

type RepositoryKpisProps = {
  totalStars: number
  totalForks: number
  repositoryCount: number
}

export default function RepositoryKpis({ totalStars, totalForks, repositoryCount }: RepositoryKpisProps) {
  return (
    <section aria-label="Показники репозиторіїв" className="ui-grid">
      <KpiCard title="Усього зірок" value={totalStars} icon={<Star />} />
      <KpiCard title="Усього форків" value={totalForks} icon={<GitFork />} />
      <KpiCard title="Репозиторіїв" value={repositoryCount} icon={<BookOpen />} />
    </section>
  )
}
