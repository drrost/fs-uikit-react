import type { Meta, StoryObj } from "@storybook/react/dist";
import { CustomControl, type CustomControlProps } from "./CustomControl";

const meta: Meta<typeof CustomControl> = {
  title: "Components/CustomControl",
  component: CustomControl,
  argTypes: {
    children: { control: "text" },
    htmlFor: { control: "text" },
    className: { control: "text" },
  },
};

export default meta;

type Story = StoryObj<typeof CustomControl>;

export const Default: Story = {
  args: {
    children: "Label",
  } as CustomControlProps,
};

export const WithHtmlFor: Story = {
  args: {
    children: "Label for input",
    htmlFor: "name",
  } as CustomControlProps,
};
