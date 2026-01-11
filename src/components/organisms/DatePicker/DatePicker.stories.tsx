import type {Meta, StoryObj} from '@storybook/react';
import {DatePicker} from './DatePicker';
import {useState} from 'react';

const meta: Meta<typeof DatePicker> = {
  title: 'Organisms/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

// Wrapper component to handle state
const DatePickerWithState = (args: any) => {
  const [value, setValue] = useState(args.value || '');
  return (
    <div style={{ width: '300px' }}>
      <DatePicker
        {...args}
        value={value}
        onChange={(newValue) => { setValue(newValue); }}
      />
    </div>
  );
};

export const Default: Story = {
  render: (args) => <DatePickerWithState {...args} />,
  args: {
    label: 'Date',
    placeholder: 'дд.мм.рррр',
  },
};

export const WithValue: Story = {
  render: (args) => <DatePickerWithState {...args} />,
  args: {
    label: 'Date',
    value: '01.01.2023',
    placeholder: 'дд.мм.рррр',
  },
};

export const Required: Story = {
  render: (args) => <DatePickerWithState {...args} />,
  args: {
    label: 'Date',
    required: true,
    placeholder: 'дд.мм.рррр',
  },
};

export const Disabled: Story = {
  render: (args) => <DatePickerWithState {...args} />,
  args: {
    label: 'Date',
    value: '01.01.2023',
    disabled: true,
    placeholder: 'дд.мм.рррр',
  },
};

export const WithError: Story = {
  render: (args) => <DatePickerWithState {...args} />,
  args: {
    label: 'Date',
    error: true,
    errorMessage: 'Please enter a valid date',
    placeholder: 'дд.мм.рррр',
  },
};
