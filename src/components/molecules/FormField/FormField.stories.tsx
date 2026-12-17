import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import Input from '../../atoms/Input/Input'
import FormField from './FormField'

const meta = {
  title: 'Molecules/FormField',
  component: FormField,
  parameters: { docs: { description: { component: 'Зв’яжіть підпис з полем через htmlFor та id. Повідомлення error замінює підказку hint.' } } },
  args: { label: 'Назва', htmlFor: 'name', hint: 'До 40 символів', error: '', children: null },
  argTypes: { children: { control: false } },
  render: function Field(args) {
    const id = args.htmlFor + useId()
    const description = args.error ? id + '-error' : args.hint ? id + '-hint' : undefined
    return (
      <FormField {...args} htmlFor={id}>
        <Input id={id} aria-describedby={description} invalid={Boolean(args.error)} />
      </FormField>
    )
  },
} satisfies Meta<typeof FormField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = { args: { error: 'Укажіть назву' } }
export const WithoutHint: Story = { args: { hint: '' } }
