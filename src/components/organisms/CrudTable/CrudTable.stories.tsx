import type { Meta, StoryObj } from "@storybook/react";
import {useState} from 'react';
import { expect, fn, userEvent, within } from "storybook/test";
import { CrudTable, type CrudTableProps } from "./CrudTable";
import {DeleteDialog, type DeleteDialogProps} from './DeleteDialog';
import {
  CreateDialog,
  type CreateDialogComponentProps,
} from './CreateDialog';
import {Button} from '../../atoms/Button';
import {Input} from '../../atoms/Input';
import {InputType} from '../../atoms/Input/Input';
import {StatusTagType} from '../../molecules/StatusTag/StatusTag';
import {ModalPopup} from '../ModalPopup/ModalPopup';
import ArrowIcon from '../../../assets/icons/ArrowIcon';

interface Person {
  id: number;
  name: string;
  email: string;
}

type PersonDraft = Pick<Person, 'name' | 'email'>;

const savePerson = fn(async (person: PersonDraft) => person);

function PersonFields({value, onChange}: {
  value: PersonDraft;
  onChange: (value: PersonDraft) => void;
}) {
  return (
    <div style={{display: 'grid', gap: 16}}>
      <label>
        Name
        <Input
          value={value.name}
          onChange={event => onChange({...value, name: event.target.value})}
        />
      </label>
      <label>
        Email
        <Input
          type={InputType.EMAIL}
          value={value.email}
          onChange={event => onChange({...value, email: event.target.value})}
        />
      </label>
    </div>
  );
}

function PersonCreateDialog({onClose}: CreateDialogComponentProps) {
  const [person, setPerson] = useState<PersonDraft>({name: '', email: ''});
  const [saving, setSaving] = useState(false);
  const isValid = person.name.trim() !== '' && person.email.trim() !== '';

  async function handleCreate() {
    setSaving(true);
    await savePerson(person);
    setSaving(false);
    onClose();
  }

  return (
    <CreateDialog
      title="New person"
      onConfirm={handleCreate}
      onClose={onClose}
      confirmDisabled={!isValid}
      confirmLoading={saving}
    >
      <PersonFields value={person} onChange={setPerson} />
    </CreateDialog>
  );
}

function CustomPersonCreateDialog({onClose}: CreateDialogComponentProps) {
  return (
    <ModalPopup title="Custom create dialog" onClose={onClose}>
      <p>Custom content and buttons without the CreateDialog wrapper.</p>
      <Button title="Close custom dialog" onClick={onClose} />
    </ModalPopup>
  );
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

export const Default: Story = {
  args: {
    data: Array.from({length: 100}, (_, index) => ({
      id: index + 1,
      name: `User ${index + 1}`,
      email: `user${index + 1}@example.com`,
    })),
    createDialog: PersonCreateDialog,
    pagination: true,
    paginationConfig: {
      pageSize: 20,
      pageSizeOptions: [10, 20, 50, 100],
      showSizeChanger: true,
    },
  },
};

const priorities = [
  {text: 'LOW', type: StatusTagType.GRAY},
  {text: 'NORMAL', type: StatusTagType.BLUE},
  {text: 'HIGH', type: StatusTagType.RED},
];

export const ColorColumn: Story = {
  args: {
    data: meta.args.data.map((person, index) => ({
      ...person,
      priority: priorities[index],
    })),
    columns: [
      {key: 'name', title: 'Name'},
      {key: 'email', title: 'Email'},
      {
        key: 'priority',
        title: 'Priority',
        type: 'Status',
        width: 160,
        align: 'center',
      },
    ],
  },
};

export const PaginationAfterSearch: Story = {
  args: {
    ...Default.args,
    data: meta.args.data,
    paginationConfig: {
      pageSize: 2,
      pageSizeOptions: [2, 5, 10],
      showSizeChanger: true,
    },
  },
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);
    const next = canvas.getAllByRole('button', {name: ''})[1];
    await userEvent.click(next);
    await expect(canvas.getByText('Сторінка 2 з 2')).toBeVisible();
    const search = canvas.getByPlaceholderText('Search by name or email');
    await userEvent.type(search, 'Jane');
    await expect(canvas.getByText('Jane Smith')).toBeVisible();
    await expect(canvas.getByText('Сторінка 1 з 1')).toBeVisible();
    await expect(next).toHaveAttribute('aria-disabled', 'true');
    await userEvent.clear(search);
    await expect(canvas.getByText('Сторінка 1 з 2')).toBeVisible();
    await expect(canvas.getByText('John Doe')).toBeVisible();
  },
};

export const CreateForm: Story = {
  args: {createDialog: PersonCreateDialog},
  play: async ({canvasElement, args}) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {name: 'Create person'}));
    const confirm = canvas.getByRole('button', {name: 'Створити'});
    await expect(confirm).toBeDisabled();
    await userEvent.type(canvas.getByRole('textbox', {name: 'Name'}), 'Alice');
    await expect(confirm).toBeDisabled();
    await userEvent.type(
      canvas.getByRole('textbox', {name: 'Email'}),
      'alice@example.com',
    );
    await expect(confirm).toBeEnabled();
    await expect(args.onCreate).not.toHaveBeenCalled();
  },
};

export const CreateAndSave: Story = {
  args: {createDialog: PersonCreateDialog},
  play: async context => {
    await CreateForm.play!(context);
    const canvas = within(context.canvasElement);
    await userEvent.click(canvas.getByRole('button', {name: 'Створити'}));
    await expect(savePerson).toHaveBeenCalledWith({
      name: 'Alice',
      email: 'alice@example.com',
    });
    await expect(canvas.queryByText('New person')).not.toBeInTheDocument();
  },
};

export const CustomCreateDialog: Story = {
  args: {createDialog: CustomPersonCreateDialog},
  play: async ({canvasElement}) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', {name: 'Create person'}));
    await expect(canvas.getByText('Custom create dialog')).toBeVisible();
    await expect(canvas.queryByRole('button', {name: 'Створити'}))
      .not.toBeInTheDocument();
  },
};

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

export const CustomRowAction: Story = {
  args: {
    rowActions: [
      {
        key: 'move',
        icon: <ArrowIcon direction="left" />,
        title: 'Move',
        onClick: fn().mockName('move'),
      },
      ...meta.args.rowActions,
    ],
  },
  play: async ({canvasElement, args}) => {
    const canvas = within(canvasElement);
    await userEvent.hover(canvas.getByText('Jane Smith'));
    await userEvent.click(canvas.getByRole('button', {name: 'Move'}));
    await expect(args.rowActions[0].onClick).toHaveBeenCalledTimes(1);
    await expect(args.rowActions[0].onClick)
      .toHaveBeenCalledWith(args.data[1], 1);
    await expect(canvas.queryByText('Delete person?'))
      .not.toBeInTheDocument();
    const buttons = canvas.getAllByRole('button');
    await userEvent.click(buttons[buttons.length - 1]);
    await expect(canvas.getByText('Delete person?')).toBeVisible();
    await expect(args.rowActions[2].onClick).not.toHaveBeenCalled();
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
