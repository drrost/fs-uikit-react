import {useState} from 'react';
import type {Meta, StoryObj} from '@storybook/react';
import {expect, fn, userEvent, within} from 'storybook/test';
import {Input, InputType} from '../../atoms/Input';
import {ColorPicker, ColorPickerProps} from './ColorPicker';

const WithState = (args: ColorPickerProps) => {
  const [value, setValue] = useState(args.value);
  return (
    <div style={{width: 300, minHeight: 300}}>
      <ColorPicker
        {...args}
        value={value}
        onChange={(next) => {
          setValue(next);
          args.onChange(next);
        }}
      />
    </div>
  );
};

const meta = {
  title: 'Organisms/ColorPicker',
  component: ColorPicker,
  parameters: {layout: 'centered'},
  tags: ['autodocs'],
  args: {value: '', onChange: fn()},
  render: (args) => <WithState {...args} />
} satisfies Meta<typeof ColorPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithValue: Story = {
  args: {value: '#008F00'},
  play: async ({canvasElement, args}) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {name: 'Choose color'}));
    await expect(canvas.getByRole('group')).toBeVisible();
    const selected = canvas.getAllByRole('button', {pressed: true});
    await expect(selected).toHaveLength(1);
    await userEvent.click(canvas.getByRole('button', {name: /#0433FF/}));
    await expect(canvas.getByRole('textbox')).toHaveValue('#0433FF');
    await expect(args.onChange).toHaveBeenLastCalledWith('#0433FF');
    await expect(canvas.queryByRole('group')).not.toBeInTheDocument();
  }
};

export const OpenPalette: Story = {
  args: {value: '#008F00'},
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {name: 'Choose color'}));
  }
};

export const ColorNames: Story = {
  args: {value: '#008F00'},
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {name: 'Choose color'}));
    await expect(canvas.getByText('Clover · #008F00')).toBeVisible();
    const moss = canvas.getByRole('button', {name: 'Moss · #009051'});
    await userEvent.hover(moss);
    await expect(canvas.getByText('Moss · #009051')).toBeVisible();
    await expect(canvas.getByRole('textbox')).toHaveValue('#008F00');
    await userEvent.unhover(moss);
    await expect(canvas.getByText('Clover · #008F00')).toBeVisible();
    await userEvent.keyboard('{ArrowRight}');
    await expect(moss).toHaveFocus();
    await expect(canvas.getByText('Moss · #009051')).toBeVisible();
    await expect(canvas.getByRole('textbox')).toHaveValue('#008F00');
  }
};

export const ManualHex: Story = {
  play: async ({canvasElement, args}) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.type(input, '#abcdef');
    await expect(args.onChange).toHaveBeenLastCalledWith('#ABCDEF');
    await userEvent.click(canvas.getByRole('button', {name: 'Choose color'}));
    await expect(canvas.queryByRole('button', {pressed: true})).toBeNull();
    await userEvent.keyboard('{Escape}');
    await expect(canvas.queryByRole('group')).not.toBeInTheDocument();
    await userEvent.clear(input);
    await userEvent.type(input, '#12');
    await expect((input as HTMLInputElement).checkValidity()).toBe(false);
    await userEvent.tab();
    await userEvent.tab();
    await expect(canvas.getByRole('alert')).toHaveTextContent('#RRGGBB');
    await userEvent.clear(input);
    await expect(args.onChange).toHaveBeenLastCalledWith('');
  }
};

export const Disabled: Story = {
  args: {value: '#0433FF', disabled: true}
};

export const Required: Story = {
  args: {required: true}
};

export const WithError: Story = {
  args: {error: true, errorMessage: 'Please select a color.'}
};

export const CustomPalette: Story = {
  args: {palette: ['#C62828', '#FDD835', '#008F00', '#0433FF']},
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', {name: 'Choose color'});
    await userEvent.click(trigger);
    await expect(canvas.getByText('#C62828')).toBeVisible();
    await userEvent.keyboard('{ArrowUp}{ArrowLeft}');
    const blue = canvas.getByRole('button', {name: /#0433FF/});
    await expect(blue).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('textbox')).toHaveValue('#0433FF');
    await expect(trigger).toHaveFocus();
  }
};

export const ThroughInput: Story = {
  render: () => {
    const [value, setValue] = useState('#D81B60');
    return (
      <div style={{width: 300, minHeight: 300}}>
        <Input
          type={InputType.COLOR_PICKER}
          name="accentColor"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </div>
    );
  }
};
