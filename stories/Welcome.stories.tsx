import type { Meta, StoryObj } from '@storybook/react-vite';

const Welcome = () => (
  <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
    <h1>Welcome to Linc UI</h1>
    <p>This is a modern UI component library built with:</p>
    <ul>
      <li>TypeScript</li>
      <li>Vite</li>
      <li>Material-UI</li>
      <li>Storybook</li>
    </ul>
    <p>Navigate to the Components section to see the available components.</p>
  </div>
);

const meta: Meta<typeof Welcome> = {
  title: 'Welcome',
  component: Welcome,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};