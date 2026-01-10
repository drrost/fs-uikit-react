import React from 'react';
import { Meta, StoryObj } from '@storybook/react/dist';
import { ErrorHappened } from './ErrorHappened';

const meta: Meta<typeof ErrorHappened> = {
  title: 'Molecules/ErrorHappened',
  component: ErrorHappened,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Error message to display'
    }
  }
};

export default meta;
type Story = StoryObj<typeof ErrorHappened>;

export const Default: Story = {
  args: {
    text: 'An error occurred'
  }
};

export const WithCustomMessage: Story = {
  args: {
    text: 'Failed to load data. Please try again.'
  }
};
