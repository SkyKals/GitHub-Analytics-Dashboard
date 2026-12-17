import type { ComponentProps } from 'react'

export type CardProps = ComponentProps<'div'> & {
  variant?: 'raised' | 'flat'
  padding?: 'none' | 'sm' | 'md'
}

export default function Card({ variant = 'raised', padding = 'md', className = '', ...props }: CardProps) {
  return <div {...props} className={`ui-card ${className}`} data-variant={variant} data-padding={padding} />
}
