import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import { FontSizeControl, type FontSizeControlProps }
  from './FontSizeControl';

const meta = {
  title: 'Molecules/FontSizeControl',
  component: FontSizeControl,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    value: 24,
    min: 12,
    max: 48,
    step: 2,
    onChange: () => {},
  },
  render: function Render(args: FontSizeControlProps) {
    const [, updateArgs] = useArgs<FontSizeControlProps>();
    return <FontSizeControl {...args} onChange={value => {
      updateArgs({ value });
      args.onChange(value);
    }} />;
  },
} satisfies Meta<typeof FontSizeControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Minimum: Story = { args: { value: 12 } };
export const Maximum: Story = { args: { value: 48 } };
export const Disabled: Story = { args: { disabled: true } };

export const Devanagari: Story = {
  render: function Render(args: FontSizeControlProps) {
    const [, updateArgs] = useArgs<FontSizeControlProps>();
    return (
      <div style={{ width: 560, maxWidth: '100%', display: 'grid',
        gap: 24, color: 'var(--label-color, #2D2D2D)' }}>
        <FontSizeControl {...args} onChange={value => {
          updateArgs({ value });
          args.onChange(value);
        }} />
        <p lang="sa" style={{ margin: 0, fontSize: args.value,
          lineHeight: 1.8 }}>
          धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः।
          मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय॥
        </p>
      </div>
    );
  },
};
