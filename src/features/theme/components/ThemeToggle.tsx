import Button from '../../../components/atoms/Button/Button'
import { Moon, Sun } from 'lucide-react'
import { useDashboardStore } from '../../../store/useDashboardStore'

export default function ThemeToggle() {
  const theme = useDashboardStore((state) => state.theme)
  const toggleTheme = useDashboardStore((state) => state.toggleTheme)
  const dark = theme === 'dark'
  const Icon = dark ? Sun : Moon

  return (
    <Button
      variant="secondary"
      aria-label={dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'}
      aria-pressed={dark}
      onClick={toggleTheme}
    >
      <Icon aria-hidden="true" />
      {dark ? 'Світла тема' : 'Темна тема'}
    </Button>
  )
}
