import type { Key, ReactNode } from 'react'
import Button from '../../atoms/Button/Button'

type Sort<F extends string> = { field: F; direction: 'asc' | 'desc' }

export type Column<T, F extends string = string> = {
  id: string
  label: string
  sortField?: F
  rowHeader?: boolean
  render: (row: T) => ReactNode
}

export type DataTableProps<T, F extends string = string> = {
  caption: string
  columns: readonly Column<T, F>[]
  rows: readonly T[]
  getRowKey: (row: T) => Key
  density?: 'normal' | 'compact'
  sort?: Sort<F>
  onSortChange?: (sort: Sort<F>) => void
}

export default function DataTable<T, F extends string = string>({
  caption, columns, rows, getRowKey, density = 'normal', sort, onSortChange,
}: DataTableProps<T, F>) {
  return (
    <div className="ui-scroll" tabIndex={0} role="region" aria-label={caption}>
      <table className="ui-table" data-density={density}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {columns.map(({ id, label, sortField }) => {
              const active = sort && sort.field === sortField
              const ascending = active && sort.direction === 'asc'
              return (
                <th key={id} scope="col" aria-sort={active ? (ascending ? 'ascending' : 'descending') : undefined}>
                  {sortField !== undefined && onSortChange ? (
                    <Button variant="ghost" size="sm" onClick={() => onSortChange({
                      field: sortField, direction: ascending ? 'desc' : 'asc',
                    })}>
                      {label}
                      <span aria-hidden="true">{active ? (ascending ? '↑' : '↓') : '↕'}</span>
                    </Button>
                  ) : label}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={getRowKey(row)}>
              {columns.map(column => column.rowHeader
                ? <th key={column.id} scope="row">{column.render(row)}</th>
                : <td key={column.id}>{column.render(row)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
