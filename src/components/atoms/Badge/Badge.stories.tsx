import type { Meta, StoryObj } from '@storybook/react-vite'
import Badge from './Badge'

const meta = {
  title: 'Atoms/Badge',
  component: Badge,
  parameters: { docs: { description: { component: 'Коротка позначка стану. Текст пояснює значення кольору.' } } },
  args: { variant: 'neutral', children: 'Чернетка' },
  argTypes: { variant: { control: 'select', options: ['neutral', 'primary', 'warning', 'danger'] } },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Primary: Story = { args: { variant: 'primary', children: 'Активний' } }
export const Warning: Story = { args: { variant: 'warning', children: 'Очікує' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Помилка' } }
