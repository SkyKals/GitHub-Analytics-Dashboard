import type { Meta, StoryObj } from '@storybook/react-vite'
import Card from './Card'

const meta = {
  title: 'Molecules/Card',
  component: Card,
  parameters: { docs: { description: { component: 'Контейнер для довільного вмісту. variant керує тінню, padding задає внутрішні відступи.' } } },
  args: { children: 'Підсумки за тиждень', variant: 'raised', padding: 'md' },
  argTypes: {
    variant: { control: 'radio', options: ['raised', 'flat'] },
    padding: { control: 'radio', options: ['none', 'sm', 'md'] },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Flat: Story = { args: { variant: 'flat' } }
export const Compact: Story = { args: { padding: 'sm' } }
export const WithoutPadding: Story = { args: { padding: 'none' } }
