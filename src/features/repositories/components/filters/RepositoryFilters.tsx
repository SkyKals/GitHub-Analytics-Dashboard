import { useId } from 'react'
import { Controller } from 'react-hook-form'
import useRepositoryFilters from '../../hooks/useRepositoryFilters'
import { repositoryLanguages } from '../../model/RepositoryQuery'
import Button from '../../../../components/atoms/Button/Button'
import Input from '../../../../components/atoms/Input/Input'
import Select from '../../../../components/atoms/Select/Select'
import FormField from '../../../../components/molecules/FormField/FormField'
import FilterPanel from '../../../../components/organisms/FilterPanel/FilterPanel'

const languages = [
  { value: '', label: 'Усі' },
  ...repositoryLanguages.map(language => ({ value: language, label: language })),
]

export default function RepositoryFilters() {
  const { control, errors, resetFilters: onReset, setFilter } = useRepositoryFilters()
  const searchId = useId()
  const languageId = useId()
  const minStarsId = useId()

  return (
    <FilterPanel
      title="Фільтри репозиторіїв"
      description="Зміни буде застосовано після короткої паузи."
      actions={<Button variant="secondary" onClick={onReset}>Скинути фільтри</Button>}
    >
      <FormField htmlFor={searchId} label="Назва репозиторію" error={errors.search?.message}>
        <Controller
          control={control}
          name="search"
          rules={{ validate: (value) => !/[:<>]/.test(value) || 'Не використовуйте qualifiers GitHub у назві.' }}
          render={({ field }) => (
            <Input
              {...field}
              id={searchId}
              type="search" autoComplete="off"
              invalid={Boolean(errors.search)}
              aria-describedby={errors.search ? `${searchId}-error` : undefined}
              onChange={event => {
                field.onChange(event)
                setFilter('search', event.target.value)
              }}
            />
          )}
        />
      </FormField>
      <FormField htmlFor={languageId} label="Мова програмування" error={errors.language?.message}>
        <Controller
          control={control}
          name="language"
          rules={{ validate: (value) => value === '' || repositoryLanguages.includes(value as (typeof repositoryLanguages)[number]) || 'Оберіть мову зі списку.' }}
          render={({ field }) => (
            <Select
              {...field}
              id={languageId}
              options={languages}
              invalid={Boolean(errors.language)}
              aria-describedby={errors.language ? `${languageId}-error` : undefined}
              onChange={event => {
                field.onChange(event)
                setFilter('language', event.target.value)
              }}
            />
          )}
        />
      </FormField>
      <FormField htmlFor={minStarsId} label="Мінімум зірок" error={errors.minStars?.message}>
        <Controller
          control={control}
          name="minStars"
          rules={{ validate: (value) => value === '' || (/^\d+$/.test(value) && Number.isSafeInteger(Number(value))) || 'Введіть невід’ємне ціле безпечне число.' }}
          render={({ field }) => (
            <Input
              {...field}
              id={minStarsId}
              type="text" inputMode="numeric"
              invalid={Boolean(errors.minStars)}
              aria-describedby={errors.minStars ? `${minStarsId}-error` : undefined}
              onChange={event => {
                field.onChange(event)
                setFilter('minStars', event.target.value)
              }}
            />
          )}
        />
      </FormField>
    </FilterPanel>
  )
}
