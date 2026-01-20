import React from 'react'
import {
  Button,
  ButtonProps,
} from '@mui/material'

export interface LincButtonProps extends Omit<ButtonProps, 'variant'> {
  /**
   * The variant of the button
   */
  variant?: 'contained' | 'outlined' | 'text'
  /**
   * The content of the button
   */
  children: React.ReactNode
}

/**
 * A customizable button component built on top of Material-UI Button
 * Hot reload test - this comment was added to test hot reload functionality
 * @deprecated Use LincButton instead
 */
export const LincButton: React.FC<LincButtonProps> = ({
  variant = 'contained',
  children,
  ...props
}) => {
  return (
    <Button variant={variant} {...props}>
      {children}
    </Button>
  )
}

LincButton.displayName = 'LincButton'
