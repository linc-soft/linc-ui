import React from 'react';
import {
  Button as MuiButton,
  ButtonProps as MuiButtonProps,
} from '@mui/material';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant'> {
  /**
   * The variant of the button
   */
  variant?: 'contained' | 'outlined' | 'text';
  /**
   * The content of the button
   */
  children: React.ReactNode;
}

/**
 * A customizable button component built on top of Material-UI Button
 * Hot reload test - this comment was added to test hot reload functionality
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'contained',
  children,
  ...props
}) => {
  return (
    <MuiButton variant={variant} {...props}>
      {children}
    </MuiButton>
  );
};

Button.displayName = 'Button';
