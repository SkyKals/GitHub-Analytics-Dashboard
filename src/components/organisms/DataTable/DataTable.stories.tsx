import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import DataTable from './DataTable'

const meta = {
  title: 'Organisms/DataTable',
  component: DataTable<{ name: string; count: number }, 'count'>,
  parameters: { docs: { description: { component: 'Колонки описують відображення рядків. Натисніть заголовок «Кількість», щоб змінити порядок. Обробник onSortChange передає поле й напрямок батьківському компоненту.' } } },
  args: {
    caption: 'Запаси',
    density: 'normal',
    columns: [
      { id: 'name', label: 'Назва', rowHeader: true, render: row => row.name },
      { id: 'count', label: 'Кількість', sortField: 'count', render: row => row.count },
    ],
    rows: [
      { name: 'Зошити', count: 24 },
      { name: 'Олівці', count: 12 },
      { name: 'Ручки', count: 36 },
    ],
    getRowKey: row => row.name,
  },
  argTypes: {
    density: { control: 'radio', options: ['normal', 'compact'] },
    columns: { control: false },
    getRowKey: { control: false },
    sort: { control: false },
  },
  render: function Inventory(args) {
    const [sort, setSort] = useState<{ field: 'count'; direction: 'asc' | 'desc' }>()
    const rows = sort ? [...args.rows].sort((a, b) =>
      sort.direction === 'asc' ? a.count - b.count : b.count - a.count) : args.rows
    return <DataTable {...args} rows={rows} sort={sort} onSortChange={setSort} />
  },
} satisfies Meta<typeof DataTable<{ name: string; count: number }, 'count'>>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Compact: Story = { args: { density: 'compact' } }
export const Empty: Story = { args: { rows: [] } }
