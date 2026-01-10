import React from 'react';
import { Meta, StoryObj } from '@storybook/react/dist';
import { Loading } from './Loading';

const meta: Meta<typeof Loading> = {
  title: 'Molecules/Loading',
  component: Loading,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Text to display with the loading spinner'
    }
  }
};

export default meta;
type Story = StoryObj<typeof Loading>;

export const Default: Story = {
  args: {
    text: 'Loading...'
  }
};

export const WithoutText: Story = {
  args: {}
};
