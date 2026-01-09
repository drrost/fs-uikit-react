import type { Meta, StoryObj } from "@storybook/react/dist";
import { ButtonV2, type ButtonProps } from "./ButtonV2";

const meta: Meta<typeof ButtonV2> = {
  title: "Components/Button",
  component: ButtonV2,
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "ghost"],
    },
    onClick: { action: "clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof ButtonV2>;

export const Primary: Story = {
  args: {
    children: "Primary Button",
    variant: "primary",
  } as ButtonProps,
};

export const Secondary: Story = {
  args: {
    children: "Secondary Button",
    variant: "secondary",
  } as ButtonProps,
};

export const Ghost: Story = {
  args: {
    children: "Ghost Button",
    variant: "ghost",
  } as ButtonProps,
};
