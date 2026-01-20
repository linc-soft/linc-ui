import type { Meta, StoryObj } from '@storybook/react-vite'
import { LincButton } from './Button'

const meta: Meta<typeof LincButton> = {
  title: 'Components/LincButton',
  component: LincButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['contained', 'outlined', 'text'],
    },
    color: {
      control: { type: 'select' },
      options: ['primary', 'secondary', 'error', 'warning', 'info', 'success'],
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

// Default button story
export const Default: Story = {
  args: {
    children: 'Button',
  },
}

// Primary button
export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'contained',
    color: 'primary',
  },
}

// Secondary button
export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'contained',
    color: 'secondary',
  },
}

// Outlined button
export const Outlined: Story = {
  args: {
    children: 'Outlined Button',
    variant: 'outlined',
  },
}

// Text button
export const Text: Story = {
  args: {
    children: 'Text Button',
    variant: 'text',
  },
}

// Disabled button
export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    disabled: true,
  },
}

// Large button
export const Large: Story = {
  args: {
    children: 'Large Button',
    size: 'large',
  },
}

// Small button
export const Small: Story = {
  args: {
    children: 'Small Button',
    size: 'small',
  },
}
