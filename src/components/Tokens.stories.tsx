import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Foundations/Tokens',
  parameters: { controls: { disable: true } },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Colors: Story = {
  render: () => (
    <div className="demo-list">
      {['primary', 'surface', 'background', 'text', 'text-muted', 'border', 'warning', 'danger'].map(token => (
        <div key={token} className="demo-sample">
          <span className="demo-swatch" data-color={token} />
          <code>--{token}</code>
        </div>
      ))}
    </div>
  ),
}

export const Typography: Story = {
  render: () => (
    <div className="demo-sample">
      <p className="demo-title">Заголовок сторінки</p>
      <p className="ui-heading">Назва розділу</p>
      <p>Основний текст</p>
      <p className="ui-description">Підпис до показника</p>
      <p className="ui-kpi-value">12 450</p>
    </div>
  ),
}

export const Spacing: Story = {
  render: () => (
    <div className="demo-sample">
      {[1, 2, 3, 4, 6, 8].map(step => (
        <div key={step} className="demo-list">
          <code>--space-{step}</code>
          <span className="demo-space" data-step={step} />
        </div>
      ))}
    </div>
  ),
}
