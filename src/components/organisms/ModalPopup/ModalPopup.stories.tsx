import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { ModalPopup, ModalSizeV1 } from './ModalPopup';
import { Button } from '../../atoms/Button';
import { ButtonVariant } from '../../atoms/Button/Button';

const meta: Meta<typeof ModalPopup> = {
  title: 'Organisms/ModalPopup',
  component: ModalPopup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text' },
    size: { control: 'radio', options: Object.values(ModalSizeV1) },
    primaryButtonText: { control: 'text' },
    secondaryButtonText: { control: 'text' },
    primaryButtonDisabled: { control: 'boolean' },
    className: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof ModalPopup>;

// Reusable stateful wrapper that toggles modal open/close
const ModalWithState = (args: any) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <Button
        variant={ButtonVariant.PRIMARY}
        title={open ? 'Закрити модалку' : 'Відкрити модалку'}
        onClick={() => setOpen((o) => !o)}
      />

      {open && (
        <ModalPopup
          {...args}
          onClose={() => setOpen(false)}
        >
          <div style={{ padding: 8 }}>
            Це контент модального вікна. Додайте сюди будь-які елементи інтерфейсу.
          </div>
        </ModalPopup>
      )}
    </div>
  );
};

export const Small: Story = {
  render: (args) => <ModalWithState {...args} />,
  args: {
    title: 'Невелике модальне вікно',
    size: ModalSizeV1.SMALL,
    primaryButtonText: 'OK',
    secondaryButtonText: 'Відміна',
  },
};

export const Big: Story = {
  render: (args) => <ModalWithState {...args} />,
  args: {
    title: 'Велике модальне вікно',
    size: ModalSizeV1.BIG,
    primaryButtonText: 'Зберегти',
    secondaryButtonText: 'Скасувати',
  },
};

export const Fullscreen: Story = {
  render: (args) => <ModalWithState {...args} />,
  args: {
    title: 'Повноекранне модальне вікно',
    size: ModalSizeV1.FULLSCREEN,
    secondaryButtonText: 'Закрити',
  },
};

export const PrimaryDisabled: Story = {
  render: (args) => <ModalWithState {...args} />,
  args: {
    title: 'Кнопка OK вимкнена',
    size: ModalSizeV1.SMALL,
    primaryButtonText: 'OK',
    primaryButtonDisabled: true,
    secondaryButtonText: 'Назад',
  },
};
