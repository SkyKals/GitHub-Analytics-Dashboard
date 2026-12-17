import type { Meta, StoryObj } from '@storybook/react-vite'
import Spinner from './Spinner'

const meta = {
  title: 'Atoms/Spinner',
  component: Spinner,
  parameters: { docs: { description: { component: 'Індикатор завантаження. Екранний читач озвучує label. Анімація враховує системні налаштування руху.' } } },
  args: { label: 'Завантаження', size: 'md' },
  argTypes: { size: { control: 'radio', options: ['sm', 'md'] } },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Small: Story = { args: { size: 'sm', label: 'Оновлення' } }
