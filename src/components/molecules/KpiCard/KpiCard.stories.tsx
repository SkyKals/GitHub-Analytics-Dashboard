import type { Meta, StoryObj } from '@storybook/react-vite'
import { Eye } from 'lucide-react'
import KpiCard from './KpiCard'

const meta = {
  title: 'Molecules/KpiCard',
  component: KpiCard,
  parameters: { docs: { description: { component: 'Показник з назвою та необов’язковою іконкою. Числа форматуються за українськими правилами.' } } },
  args: { title: 'Перегляди', value: 12450, variant: 'raised' },
  argTypes: { icon: { control: false }, variant: { control: 'radio', options: ['raised', 'flat'] } },
} satisfies Meta<typeof KpiCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithIcon: Story = { args: { icon: <Eye /> } }
export const Flat: Story = { args: { variant: 'flat', title: 'Виконано', value: '87%' } }
