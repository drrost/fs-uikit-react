import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import { FilterButton, type FilterButtonProps } from './FilterButton';

const meta = {
  title: 'Atoms/FilterButton',
  component: FilterButton,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { label: 'MW', selected: false },
  render: function Render(args: FilterButtonProps) {
    const [, updateArgs] = useArgs<FilterButtonProps>();
    return (
      <FilterButton {...args} onChange={selected => {
        updateArgs({ selected });
        args.onChange?.(selected);
      }} />
    );
  },
} satisfies Meta<typeof FilterButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Selected: Story = { args: { selected: true } };
export const WithCount: Story = { args: { count: 120 } };
export const ZeroCount: Story = { args: { count: 0 } };
export const Disabled: Story = { args: { disabled: true } };
export const SelectedDisabled: Story = {
  args: { selected: true, disabled: true },
};

export const Interactive = () => {
  const [selected, setSelected] = useState(false);
  return (
    <FilterButton label="MW" selected={selected} onChange={setSelected} />
  );
};
