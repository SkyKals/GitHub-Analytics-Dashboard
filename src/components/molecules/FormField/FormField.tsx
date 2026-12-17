import type { ReactNode } from 'react'

export type FormFieldProps = {
  label: string
  htmlFor: string
  error?: string
  hint?: string
  children: ReactNode
}

export default function FormField({ label, htmlFor, error, hint, children }: FormFieldProps) {
  return (
    <div className="ui-field">
      <label htmlFor={htmlFor}>{label}</label>
      {children}
      {error ? <p role="alert" id={`${htmlFor}-error`}>{error}</p> :
        hint && <p id={`${htmlFor}-hint`}>{hint}</p>}
    </div>
  )
}
