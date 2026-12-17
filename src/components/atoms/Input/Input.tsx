import type { ComponentProps } from 'react'

export type InputProps = Omit<ComponentProps<'input'>, 'children'> & {
  invalid?: boolean
}

export default function Input({ invalid, className = '', ...props }: InputProps) {
  return (
    <input {...props} className={`ui-control ${className}`} aria-invalid={invalid ?? props['aria-invalid']} />
  )
}
