import React from 'react';
import { Meta, StoryObj } from '@storybook/react/dist';
import { NoResultsFound } from './NoResultsFound';

const meta: Meta<typeof NoResultsFound> = {
  title: 'Molecules/NoResultsFound',
  component: NoResultsFound,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Text to display when no results are found'
    }
  }
};

export default meta;
type Story = StoryObj<typeof NoResultsFound>;

export const Default: Story = {
  args: {
    text: 'Нічого не знайдено'
  }
};

export const WithCustomText: Story = {
  args: {
    text: 'За вашим запитом нічого не знайдено'
  }
};
