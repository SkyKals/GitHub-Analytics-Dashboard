import type { Meta, StoryObj } from '@storybook/react-vite'
import Input from './Input'

const meta = {
  title: 'Atoms/Input',
  component: Input,
  parameters: { docs: { description: { component: 'Поле приймає стандартні атрибути input. Прапорець invalid позначає помилку для браузера й екранного читача.' } } },
  args: { 'aria-label': 'Назва', placeholder: 'Введіть назву', invalid: false, disabled: false },
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Search: Story = { args: { type: 'search', placeholder: 'Пошук' } }
export const Invalid: Story = { args: { invalid: true, defaultValue: '<>' } }
export const Disabled: Story = { args: { disabled: true } }
