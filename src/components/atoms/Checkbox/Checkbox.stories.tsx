import React from 'react';
import {
  Checkbox,
  CheckboxProps,
  CheckboxSize,
  CheckboxVariant
} from './Checkbox';

export default {
  title: 'Atoms/Checkbox',
  component: Checkbox,
  argTypes: {
    variant: {
      control: { type: 'select', options: Object.values(CheckboxVariant) },
      defaultValue: CheckboxVariant.PRIMARY,
    },
    size: {
      control: { type: 'select', options: Object.values(CheckboxSize) },
      defaultValue: CheckboxSize.MEDIUM,
    },
    disabled: {
      control: 'boolean',
      defaultValue: false,
    },
    checked: {
      control: 'boolean',
    },
    defaultChecked: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
      defaultValue: false,
    },
    onChange: { action: 'changed' },
  },
};

// Template for creating stories
const Template = (args: CheckboxProps) => <Checkbox {...args} />;

// Basic checkbox story
export const Basic = Template.bind({});
Basic.args = {
  label: 'Basic Checkbox',
};

// Checked checkbox story
export const Checked = Template.bind({});
Checked.args = {
  label: 'Checked Checkbox',
  defaultChecked: true,
};

// PRIMARY variant story
export const Primary = Template.bind({});
Primary.args = {
  label: 'PRIMARY Checkbox',
  variant: CheckboxVariant.PRIMARY,
  defaultChecked: true,
};

// SECONDARY variant story
export const Secondary = Template.bind({});
Secondary.args = {
  label: 'SECONDARY Checkbox',
  variant: CheckboxVariant.SECONDARY,
  defaultChecked: true,
};

// SMALL size story
export const Small = Template.bind({});
Small.args = {
  label: 'SMALL Checkbox',
  size: CheckboxSize.SMALL,
};

// LARGE size story
export const Large = Template.bind({});
Large.args = {
  label: 'LARGE Checkbox',
  size: CheckboxSize.LARGE,
};

// Disabled checkbox story
export const Disabled = Template.bind({});
Disabled.args = {
  label: 'Disabled Checkbox',
  disabled: true,
};

// Disabled and checked checkbox story
export const DisabledChecked = Template.bind({});
DisabledChecked.args = {
  label: 'Disabled Checked Checkbox',
  disabled: true,
  defaultChecked: true,
};

export const Invalid = Template.bind({});
Invalid.args = {
  label: 'Accept terms',
  required: true,
  error: true,
  errorMessage: 'Accept the terms to continue.',
};

// Required checkbox story
export const Required = Template.bind({});
Required.args = {
  label: 'Required Checkbox',
  required: true,
};

// Checkbox with rich content label
export const RichLabel = Template.bind({});
RichLabel.args = {
  label: (
    <div>
      <span style={{ fontWeight: 'bold' }}>I agree to the </span>
      <a href="#" style={{ color: '#3182ce' }}>Terms and Conditions</a>
    </div>
  ),
};
