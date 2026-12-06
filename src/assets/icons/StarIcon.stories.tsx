import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { StarIcon } from './StarIcon';

const meta = {
  title: 'Icons/StarIcon',
  component: StarIcon,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { filled: false, width: 24, height: 24, title: 'Favorite' },
} satisfies Meta<typeof StarIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Outline: Story = {};
export const Filled: Story = { args: { filled: true } };

export const Sizes = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
    {[16, 20, 24, 32].map(size => (
      <StarIcon key={size} width={size} height={size} title={`${size}px`} />
    ))}
  </div>
);

export const Interactive = () => {
  const [filled, setFilled] = useState(false);
  const label = filled ? 'Remove from favorites' : 'Add to favorites';
  return (
    <button type="button" aria-pressed={filled} aria-label={label}
      title={label} onClick={() => setFilled(value => !value)}
      style={{ background: 'transparent', border: 0,
        padding: 8, cursor: 'pointer' }}>
      <StarIcon filled={filled} />
    </button>
  );
};
