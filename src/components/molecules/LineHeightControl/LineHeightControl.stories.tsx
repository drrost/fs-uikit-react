import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { useArgs } from 'storybook/preview-api';
import { LineHeightControl, type LineHeightControlProps }
  from './LineHeightControl';

const meta = {
  title: 'Molecules/LineHeightControl',
  component: LineHeightControl,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: {
    value: 1.2,
    min: 1,
    max: 3,
    step: 0.1,
    onChange: () => {},
  },
  render: function Render(args: LineHeightControlProps) {
    const [, updateArgs] = useArgs<LineHeightControlProps>();
    return <LineHeightControl {...args} onChange={value => {
      updateArgs({ value });
      args.onChange(value);
    }} />;
  },
} satisfies Meta<typeof LineHeightControl>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Minimum: Story = { args: { value: 1 } };
export const Maximum: Story = { args: { value: 3 } };
export const Disabled: Story = { args: { disabled: true } };

export const Devanagari: Story = {
  render: function Render(args: LineHeightControlProps) {
    const [, updateArgs] = useArgs<LineHeightControlProps>();
    return (
      <div style={{ width: 560, maxWidth: '100%', display: 'grid',
        gap: 24, color: 'var(--label-color, #2D2D2D)' }}>
        <LineHeightControl {...args} onChange={value => {
          updateArgs({ value });
          args.onChange(value);
        }} />
        <p lang="sa" style={{ margin: 0, fontSize: 28,
          whiteSpace: 'pre-line', lineHeight: args.value }}>
          {'धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः।\n' +
            'मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय॥'}
        </p>
      </div>
    );
  },
};
