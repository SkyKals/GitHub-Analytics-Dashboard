import Button from '../../../components/atoms/Button/Button'
import { Heart } from 'lucide-react'
import { useDashboardStore } from '../../../store/useDashboardStore'

type FavoriteButtonProps = {
  repositoryId: number
}

export default function FavoriteButton({ repositoryId }: FavoriteButtonProps) {
  const isFavorite = useDashboardStore((state) => state.favoriteIds.includes(repositoryId))
  const toggleFavorite = useDashboardStore((state) => state.toggleFavorite)
  const label = isFavorite ? 'Видалити з обраного' : 'Додати до обраного'

  return (
    <Button
      variant={isFavorite ? 'primary' : 'secondary'}
      aria-label={label}
      aria-pressed={isFavorite}
      onClick={() => toggleFavorite(repositoryId)}
    >
      <Heart aria-hidden="true" fill={isFavorite ? 'currentColor' : 'none'} />
      <span>{label}</span>
    </Button>
  )
}
