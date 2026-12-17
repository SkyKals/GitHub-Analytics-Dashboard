import type { Preview } from '@storybook/react-vite'
import '../src/app/styles.css'
import './preview.css'

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    theme: {
      description: 'Тема прикладу',
      toolbar: {
        icon: 'paintbrush',
        dynamicTitle: true,
        items: [
          { value: 'light', title: 'Світла' },
          { value: 'dark', title: 'Темна' },
        ],
      },
    },
  },
  initialGlobals: { theme: 'light' },
  parameters: {
    layout: 'fullscreen',
    options: { storySort: { order: ['Foundations', 'Atoms', 'Molecules', 'Organisms'] } },
    controls: { expanded: true },
  },
  decorators: [
    (Story, { globals }) => (
      <div className={globals.theme === 'dark' ? 'demo dark' : 'demo'}>
        <Story />
      </div>
    ),
  ],
}

export default preview
