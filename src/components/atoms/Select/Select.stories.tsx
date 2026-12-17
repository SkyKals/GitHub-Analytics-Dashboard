import type { Meta, StoryObj } from '@storybook/react-vite'
import Select from './Select'

const meta = {
  title: 'Atoms/Select',
  component: Select,
  parameters: { docs: { description: { component: 'Передайте список options з підписом label і значенням value. Окремий варіант можна вимкнути через disabled.' } } },
  args: {
    'aria-label': 'Період',
    options: [
      { label: 'Тиждень', value: 'week' },
      { label: 'Місяць', value: 'month' },
      { label: 'Рік', value: 'year', disabled: true },
    ],
    invalid: false,
    disabled: false,
  },
} satisfies Meta<typeof Select>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = { args: { invalid: true } }
export const Disabled: Story = { args: { disabled: true, defaultValue: 'month' } }
