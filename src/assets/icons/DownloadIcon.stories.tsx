import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DownloadIcon } from './DownloadIcon';
import {
  TransparentButton,
  TransparentButtonVariant,
} from '../../components/atoms/TransparentButton/TransparentButton';

const meta = {
  title: 'Icons/DownloadIcon',
  component: DownloadIcon,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { width: 24, height: 24, title: 'Download' },
} satisfies Meta<typeof DownloadIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ExportButton = () => (
  <TransparentButton
    icon={<DownloadIcon width={20} height={20} />}
    title="Export"
    variant={TransparentButtonVariant.TERTIARY}
  />
);

export const IconOnlyButton = () => (
  <TransparentButton
    icon={<DownloadIcon width={20} height={20} title="Export" />}
    variant={TransparentButtonVariant.TERTIARY}
  />
);
