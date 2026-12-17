import type { Meta, StoryObj } from '@storybook/react-vite'
import Button from './Button'

const meta = {
  title: 'Atoms/Button',
  component: Button,
  parameters: { docs: { description: { component: 'Виберіть вигляд дії через variant і розмір через size. Кнопка за замовчуванням не надсилає форму.' } } },
  args: { children: 'Застосувати', variant: 'primary', size: 'md', disabled: false },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'danger', 'ghost'] },
    size: { control: 'radio', options: ['sm', 'md'] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Скинути' } }
export const Danger: Story = { args: { variant: 'danger', children: 'Видалити' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Скасувати' } }
export const Small: Story = { args: { size: 'sm' } }
export const Disabled: Story = { args: { disabled: true } }
