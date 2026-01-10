import React from 'react';
import {Meta, StoryObj} from '@storybook/react/dist';
import {StickyPanel} from './StickyPanel';

const meta: Meta<typeof StickyPanel> = {
  title: 'Molecules/StickyPanel',
  component: StickyPanel,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    onPrimaryButtonClick: { action: 'primary button clicked' },
    onSecondaryButtonClick: { action: 'secondary button clicked' },
    onDestructiveButtonClick: { action: 'destructive button clicked' },
  },
};

export default meta;
type Story = StoryObj<typeof StickyPanel>;

// Default story with primary and secondary buttons
export const Default: Story = {
  args: {
    primaryButtonText: 'Save',
    secondaryButtonText: 'Cancel',
    onPrimaryButtonClick: action('primary button clicked'),
    onSecondaryButtonClick: action('secondary button clicked'),
  },
};

// Story with disabled primary button
export const DisabledPrimaryButton: Story = {
  args: {
    primaryButtonText: 'Save',
    secondaryButtonText: 'Cancel',
    primaryButtonDisabled: true,
    onPrimaryButtonClick: action('primary button clicked'),
    onSecondaryButtonClick: action('secondary button clicked'),
  },
};

// Story with loading primary button
export const LoadingPrimaryButton: Story = {
  args: {
    primaryButtonText: 'Saving...',
    secondaryButtonText: 'Cancel',
    primaryButtonLoading: true,
    onPrimaryButtonClick: action('primary button clicked'),
    onSecondaryButtonClick: action('secondary button clicked'),
  },
};

// Story with destructive button
export const WithDestructiveButton: Story = {
  args: {
    primaryButtonText: 'Save',
    secondaryButtonText: 'Cancel',
    destructiveButtonText: 'Delete',
    onPrimaryButtonClick: action('primary button clicked'),
    onSecondaryButtonClick: action('secondary button clicked'),
    onDestructiveButtonClick: action('destructive button clicked'),
  },
};

// Story with custom content
export const WithCustomContent: Story = {
  args: {
    primaryButtonText: 'Save',
    secondaryButtonText: 'Cancel',
    onPrimaryButtonClick: action('primary button clicked'),
    onSecondaryButtonClick: action('secondary button clicked'),
    children: (
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span style={{ marginRight: '16px' }}>Unsaved changes</span>
      </div>
    ),
  },
};
