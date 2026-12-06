import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import {
  FilterButtonGroup, type FilterButtonGroupProps,
} from './FilterButtonGroup';

const options = [
  { value: 'mw', label: 'MW' },
  { value: 'ap90', label: 'AP90' },
  { value: 'vcp', label: 'VCP' },
];

const meta = {
  title: 'Molecules/FilterButtonGroup',
  component: FilterButtonGroup,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  render: function Render(args: FilterButtonGroupProps) {
    const [, updateArgs] = useArgs<FilterButtonGroupProps>();
    return (
      <FilterButtonGroup {...args} onChange={value => {
        updateArgs({ value });
        args.onChange(value);
      }} />
    );
  },
  args: {
    options,
    value: ['mw', 'ap90', 'vcp'],
    onChange: () => {},
    'aria-label': 'Dictionaries',
  },
} satisfies Meta<typeof FilterButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllSelected: Story = {};
export const NoneSelected: Story = { args: { value: [] } };
export const PartiallySelected: Story = { args: { value: ['mw', 'vcp'] } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledOption: Story = {
  args: {
    options: options.map(option => ({
      ...option, disabled: option.value === 'ap90',
    })),
  },
};
export const WithCounts: Story = {
  args: {
    options: options.map((option, index) => ({
      ...option, count: index * 10,
    })),
  },
};

export const Interactive = () => {
  const [value, setValue] = useState(['mw', 'ap90', 'vcp']);
  return (
    <FilterButtonGroup options={options} value={value}
      onChange={setValue} aria-label="Dictionaries" />
  );
};
