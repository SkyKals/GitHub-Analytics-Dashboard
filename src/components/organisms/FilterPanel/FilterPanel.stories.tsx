import type { Meta, StoryObj } from '@storybook/react-vite'
import { useId } from 'react'
import Button from '../../atoms/Button/Button'
import Input from '../../atoms/Input/Input'
import Select from '../../atoms/Select/Select'
import FormField from '../../molecules/FormField/FormField'
import FilterPanel from './FilterPanel'

const meta = {
  title: 'Organisms/FilterPanel',
  component: FilterPanel,
  parameters: { docs: { description: { component: 'Передайте поля як children, а кнопки через actions. Перемикач layout змінює розташування полів.' } } },
  args: { title: 'Фільтри', description: 'Введіть назву й виберіть стан.', layout: 'grid', children: null },
  argTypes: {
    layout: { control: 'radio', options: ['grid', 'stack'] },
    children: { control: false },
    actions: { control: false },
  },
  render: function Filters(args) {
    const id = useId()
    return (
      <form>
        <FilterPanel {...args} actions={<Button type="reset" variant="secondary">Скинути</Button>}>
          <FormField htmlFor={id} label="Назва"><Input id={id} type="search" /></FormField>
          <FormField htmlFor={id + '-status'} label="Стан">
            <Select id={id + '-status'} options={[
              { label: 'Усі', value: '' },
              { label: 'Активні', value: 'active' },
            ]} />
          </FormField>
        </FilterPanel>
      </form>
    )
  },
} satisfies Meta<typeof FilterPanel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Stack: Story = { args: { layout: 'stack' } }
