import type { Meta, StoryObj } from "@storybook/react";
import { Button, type ButtonProps } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "ghost"],
    },
    onClick: { action: "clicked" },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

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
