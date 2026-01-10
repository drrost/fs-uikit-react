import { Meta, StoryObj } from '@storybook/react/dist';
import { TransparentButton, TransparentButtonVariant } from './TransparentButton';
import GearIcon from '../../../assets/icons/GearIcon';
import CopyIcon from '../../../assets/icons/CopyIcon';

const meta: Meta<typeof TransparentButton> = {
  title: 'Atoms/TransparentButton',
  component: TransparentButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof TransparentButton>;

export const Primary: Story = {
  args: {
    variant: TransparentButtonVariant.PRIMARY,
    title: 'Primary Button',
    icon: <GearIcon />,
  },
};

export const Destructive: Story = {
  args: {
    variant: TransparentButtonVariant.DESTRUCTIVE,
    title: 'Destructive Button',
    icon: <GearIcon />,
  },
};

export const Tertiary: Story = {
  args: {
    variant: TransparentButtonVariant.TERTIARY,
    title: 'Tertiary Button',
    icon: <GearIcon />,
  },
};

export const IconOnly: Story = {
  args: {
    variant: TransparentButtonVariant.PRIMARY,
    icon: <GearIcon />,
  },
};

export const Disabled: Story = {
  args: {
    variant: TransparentButtonVariant.PRIMARY,
    title: 'Disabled Button',
    icon: <GearIcon />,
    disabled: true,
  },
};

export const WithDifferentIcon: Story = {
  args: {
    variant: TransparentButtonVariant.PRIMARY,
    title: 'With Copy Icon',
    icon: <CopyIcon />,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
      <div>
        <TransparentButton
          variant={TransparentButtonVariant.PRIMARY}
          title="Primary Button"
          icon={<GearIcon />}
        />
      </div>
      <div>
        <TransparentButton
          variant={TransparentButtonVariant.DESTRUCTIVE}
          title="Destructive Button"
          icon={<GearIcon />}
        />
      </div>
      <div>
        <TransparentButton
          variant={TransparentButtonVariant.TERTIARY}
          title="Tertiary Button"
          icon={<GearIcon />}
        />
      </div>
      <div>
        <TransparentButton
          variant={TransparentButtonVariant.PRIMARY}
          icon={<GearIcon />}
        />
      </div>
      <div>
        <TransparentButton
          variant={TransparentButtonVariant.PRIMARY}
          title="Disabled Button"
          icon={<GearIcon />}
          disabled
        />
      </div>
    </div>
  ),
};
