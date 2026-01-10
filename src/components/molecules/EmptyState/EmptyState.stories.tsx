import React from 'react';
import { Meta, StoryObj } from '@storybook/react/dist';
import { EmptyState } from './EmptyState';

const meta: Meta<typeof EmptyState> = {
  title: 'Molecules/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Text to display in the empty state'
    }
  }
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: {
    text: 'No data available'
  }
};

export const CustomMessage: Story = {
  args: {
    text: 'No results found for your search'
  }
};
