import { LoaderCircle } from 'lucide-react'

export type SpinnerProps = {
  size?: 'sm' | 'md'
  label?: string
}

export default function Spinner({ size = 'md', label = 'Завантаження' }: SpinnerProps) {
  return (
    <span role="status" className="ui-spinner" data-size={size}>
      <LoaderCircle aria-hidden="true" className="motion-safe:animate-spin" />
      <span className="sr-only">{label}</span>
    </span>
  )
}
