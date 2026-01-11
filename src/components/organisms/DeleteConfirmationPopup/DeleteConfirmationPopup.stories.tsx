import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { DeleteConfirmationPopup } from './DeleteConfirmationPopup';
import { Button } from '../../atoms/Button';
import { ButtonVariant } from '../../atoms/Button/Button';

const meta: Meta<typeof DeleteConfirmationPopup> = {
  title: 'Organisms/DeleteConfirmationPopup',
  component: DeleteConfirmationPopup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    name: { control: 'text' },
    confirmButtonText: { control: 'text' },
    cancelButtonText: { control: 'text' },
    className: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof DeleteConfirmationPopup>;

const DeletePopupWithState = (args: any) => {
  const [open, setOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleConfirm = () => {
    setConfirmed(true);
    setOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
      <Button
        variant={ButtonVariant.DESTRUCTIVE}
        title={open ? 'Закрити підтвердження' : 'Видалити елемент'}
        onClick={() => setOpen((o) => !o)}
      />
      {confirmed && <div style={{ color: 'var(--color-success, green)' }}>Видалення підтверджено</div>}

      {open && (
        <DeleteConfirmationPopup
          {...args}
          onClose={() => setOpen(false)}
          onConfirmButtonClick={handleConfirm}
          onCancelButtonClick={() => setOpen(false)}
        />
      )}
    </div>
  );
};

export const Default: Story = {
  render: (args) => <DeletePopupWithState {...args} />,
  args: {
    name: 'запис',
  },
};

export const CustomTexts: Story = {
  render: (args) => <DeletePopupWithState {...args} />,
  args: {
    name: 'користувача',
    confirmButtonText: 'Так, видалити',
    cancelButtonText: 'Ні, залишити',
  },
};
