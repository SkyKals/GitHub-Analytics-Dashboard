import type { ComponentProps } from 'react'

export type SelectProps = Omit<ComponentProps<'select'>, 'children'> & {
  invalid?: boolean
  options: readonly { value: string; label: string; disabled?: boolean }[]
}

export default function Select({ options, invalid, className = '', ...props }: SelectProps) {
  return (
    <select {...props} className={`ui-control ${className}`} aria-invalid={invalid ?? props['aria-invalid']}>
      {options.map(({ value, label, disabled }) => (
        <option key={value} value={value} disabled={disabled}>{label}</option>
      ))}
    </select>
  )
}
