import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "storybook/test";
import { CrudTable, type CrudTableProps } from "./CrudTable";
import {DeleteDialog, type DeleteDialogProps} from './DeleteDialog';

interface Person {
  id: number;
  name: string;
  email: string;
}

function Example(props: CrudTableProps<Person>) {
  return <CrudTable {...props} />;
}

function PersonDeleteDialog(props: DeleteDialogProps) {
  return (
    <DeleteDialog
      {...props}
      message={`${props.message}\nCustom confirmation message.`}
    />
  );
}

const meta = {
  title: "Organisms/CrudTable",
  component: Example,
  tags: ["autodocs"],
  parameters: { layout: "padded" },
  args: {
    data: [
      { id: 1, name: "John Doe", email: "john@example.com" },
      { id: 2, name: "Jane Smith", email: "jane@example.com" },
      { id: 3, name: "Bob Johnson", email: "bob@example.com" },
    ],
    columns: [
      { key: "name", title: "Name", width: "50%" },
      { key: "email", title: "Email", width: "50%" },
    ],
    rowActions: [
      { type: 'edit', onClick: fn().mockName('edit') },
      { type: 'delete', onClick: fn().mockName('delete') },
    ],
    getSearchText: person => `${person.name} ${person.email}`,
    searchPlaceholder: "Search by name or email",
    createLabel: "Create person",
    emptyText: "No people yet",
    noResultsText: query => `No results for “${query}”`,
    noResultsDescription: "Try a different search term.",
    deleteTitle: 'Delete person?',
    deleteMessage: person =>
      `Delete ${person.name}? This action cannot be undone.`,
    onCreate: fn(),
  },
} satisfies Meta<typeof Example>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DeleteConfirmation: Story = {
  play: async ({canvasElement, args}) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByText('Jane Smith'));
    const buttons = canvas.getAllByRole('button');
    await userEvent.click(buttons[buttons.length - 1]);
    await expect(canvas.getByText('Delete person?')).toBeVisible();
    await expect(canvas.getByText(
      'Delete Jane Smith? This action cannot be undone.',
    )).toBeVisible();
    await expect(args.rowActions[1].onClick).not.toHaveBeenCalled();
  },
};

export const CustomDeleteDialog: Story = {
  args: {deleteDialog: PersonDeleteDialog},
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByText('Jane Smith'));
    const buttons = canvas.getAllByRole('button');
    await userEvent.click(buttons[buttons.length - 1]);
    await expect(canvas.getByText(/Custom confirmation message/))
      .toBeVisible();
  },
};

export const Empty: Story = {
  args: { data: [] },
};

export const Loading: Story = {
  args: { loading: true, data: [] },
};

export const NoResults: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(
      canvas.getByPlaceholderText("Search by name or email"),
      "missing",
    );
  },
};
