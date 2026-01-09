import React from 'react';
import {Button, ButtonProps} from './Button';
import CanIcon from '../../../assets/icons/CanIcon';

export default {
  title: 'Atoms/Button',
  component: Button,
  argTypes: {
    variant: {
      control: { type: 'select', options: ['primary', 'secondary', 'destructive'] },
      defaultValue: 'primary',
    },
    disabled: {
      control: 'boolean',
      defaultValue: false,
    },
    loading: {
      control: 'boolean',
      defaultValue: false,
    },
    onClick: { action: 'clicked' },
  },
};

// Template for creating stories
const Template = (args: ButtonProps) => <Button {...args} />;

// Primary button story
export const Primary = Template.bind({});
Primary.args = {
  variant: 'primary',
  title: 'Primary Button',
};

// Secondary button story
export const Secondary = Template.bind({});
Secondary.args = {
  variant: 'secondary',
  title: 'Secondary Button',
};

// Destructive button story
export const Destructive = Template.bind({});
Destructive.args = {
  variant: 'destructive',
  title: 'Destructive Button',
};


// Disabled button story
export const Disabled = Template.bind({});
Disabled.args = {
  disabled: true,
  title: 'Disabled Button',
};

// Loading button story
export const Loading = Template.bind({});
Loading.args = {
  loading: true,
  title: 'Loading Button',
};

// Button with icon example
export const WithIcon = Template.bind({});
WithIcon.args = {
  title: 'Button with Icon',
  icon: (
    <svg 
      width="16" 
      height="16" 
      viewBox="0 0 16 16" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" 
        fill="currentColor"
      />
    </svg>
  ),
};

// Button with icon and loading state
export const WithIconAndLoading = Template.bind({});
WithIconAndLoading.args = {
  title: 'Loading with Icon',
  loading: true,
  icon: (
    <svg 
      width="16" 
      height="16" 
      viewBox="0 0 16 16" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <path 
        d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" 
        fill="currentColor"
      />
    </svg>
  ),
};

// Button with CanIcon (trash can)
export const WithCanIcon = Template.bind({});
WithCanIcon.args = {
  title: 'Delete',
  variant: 'destructive',
  icon: <CanIcon width="16" height="16" />,
};

// Button with CanIcon and loading state
export const WithCanIconAndLoading = Template.bind({});
WithCanIconAndLoading.args = {
  title: 'Deleting...',
  variant: 'destructive',
  loading: true,
  icon: <CanIcon width="16" height="16" />,
};
