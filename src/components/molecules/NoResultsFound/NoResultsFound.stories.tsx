import type { Meta, StoryObj } from "@storybook/react";
import { NoResultsFound } from "./NoResultsFound";

const meta = {
  title: "Molecules/NoResultsFound",
  component: NoResultsFound,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    text: "Немає результатів за запитом “паляниця”",
    description: "Спробуйте змінити пошуковий термін.",
  },
} satisfies Meta<typeof NoResultsFound>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
