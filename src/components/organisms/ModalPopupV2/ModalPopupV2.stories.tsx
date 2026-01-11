import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { ModalPopupV2 } from './ModalPopupV2';
import { ModalProvider, ModalContainer, ModalSize, useModal } from '.';
import { Button } from '../../atoms/Button';
import { ButtonVariant } from '../../atoms/Button/Button';

const meta: Meta<typeof ModalPopupV2> = {
  title: 'Organisms/ModalPopupV2',
  component: ModalPopupV2,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    size: { control: 'radio', options: Object.values(ModalSize) },
    className: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof ModalPopupV2>;

// Direct usage with local state
const ModalV2WithState = (args: any) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button
        variant={ButtonVariant.PRIMARY}
        title={open ? 'Закрити модалку' : 'Відкрити модалку'}
        onClick={() => setOpen((o) => !o)}
      />

      {open && (
        <ModalPopupV2
          {...args}
          onClose={() => setOpen(false)}
          content={
            <div style={{ padding: 8 }}>
              Це контент модального вікна V2. Тут може бути будь-який JSX.
            </div>
          }
        />
      )}
    </div>
  );
};

export const DirectUsage: Story = {
  render: (args) => <ModalV2WithState {...args} />,
  args: {
    title: 'Модальне вікно V2',
    size: ModalSize.SMALL,
  },
};

// Provider-based usage demonstrating centralized modal management
const ProviderDemoInner: React.FC = () => {
  const { openModal } = useModal();
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Button
        variant={ButtonVariant.PRIMARY}
        title="Small"
        onClick={() => openModal(ModalSize.SMALL, 'Small modal', <div style={{ padding: 8 }}>Контент SMALL</div>)}
      />
      <Button
        variant={ButtonVariant.PRIMARY}
        title="Big"
        onClick={() => openModal(ModalSize.BIG, 'Big modal', <div style={{ padding: 8 }}>Контент BIG</div>)}
      />
      <Button
        variant={ButtonVariant.PRIMARY}
        title="Fullscreen"
        onClick={() => openModal(ModalSize.FULLSCREEN, 'Fullscreen modal', <div style={{ padding: 8 }}>Контент FULLSCREEN</div>)}
      />
    </div>
  );
};

const ProviderDemoWrapper: React.FC = () => {
  return (
    <ModalProvider>
      <ProviderDemoInner />
      <ModalContainer />
    </ModalProvider>
  );
};

export const WithProvider: Story = {
  render: () => <ProviderDemoWrapper />,
};
