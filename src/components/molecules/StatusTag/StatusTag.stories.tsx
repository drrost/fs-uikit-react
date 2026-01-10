import type { Meta, StoryObj } from '@storybook/react/dist';
import { StatusTag, StatusTagType } from './StatusTag';

// Define the metadata for the component
const meta = {
  title: 'Molecules/StatusTag',
  component: StatusTag,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Text content of the status tag',
    },
    type: {
      control: { 
        type: 'select', 
        options: Object.values(StatusTagType)
      },
      description: 'Type of the status tag which determines its color',
    },
    className: {
      control: 'text',
      description: 'Optional additional className',
    },
  },
} satisfies Meta<typeof StatusTag>;

export default meta;
type Story = StoryObj<typeof meta>;

// Basic status tag story
export const Basic: Story = {
  args: {
    text: 'Status',
    type: StatusTagType.GRAY,
  },
};

// All status tag types
export const AllTypes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <StatusTag text="Green Status" type={StatusTagType.GREEN} />
    <StatusTag text="Black Status" type={StatusTagType.BLACK} />
    <StatusTag text="Orange Status" type={StatusTagType.ORANGE} />
    <StatusTag text="Blue Status" type={StatusTagType.BLUE} />
    <StatusTag text="Gray Status" type={StatusTagType.GRAY} />
    <StatusTag text="Red Status" type={StatusTagType.RED} />
  </div>
);

// Status tag types in a row
export const TypesInRow = () => (
  <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem', flexWrap: 'wrap' }}>
    <StatusTag text="Green" type={StatusTagType.GREEN} />
    <StatusTag text="Black" type={StatusTagType.BLACK} />
    <StatusTag text="Orange" type={StatusTagType.ORANGE} />
    <StatusTag text="Blue" type={StatusTagType.BLUE} />
    <StatusTag text="Gray" type={StatusTagType.GRAY} />
    <StatusTag text="Red" type={StatusTagType.RED} />
  </div>
);

// Status tag with custom class
export const WithCustomClass: Story = {
  args: {
    text: 'Custom Class',
    type: StatusTagType.BLUE,
    className: 'custom-status-tag',
  },
};

// Status tags with different text lengths
export const DifferentTextLengths = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <StatusTag text="Short" type={StatusTagType.GREEN} />
    <StatusTag text="Medium length text" type={StatusTagType.BLUE} />
    <StatusTag text="This is a very long status tag text to demonstrate wrapping" type={StatusTagType.ORANGE} />
  </div>
);

// Use cases examples
export const UseCaseExamples = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div>
      <h3>Status indicators:</h3>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <StatusTag text="Active" type={StatusTagType.GREEN} />
        <StatusTag text="Pending" type={StatusTagType.ORANGE} />
        <StatusTag text="Inactive" type={StatusTagType.GRAY} />
        <StatusTag text="Error" type={StatusTagType.RED} />
      </div>
    </div>
    <div>
      <h3>Priority levels:</h3>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <StatusTag text="High" type={StatusTagType.RED} />
        <StatusTag text="Medium" type={StatusTagType.ORANGE} />
        <StatusTag text="Low" type={StatusTagType.BLUE} />
      </div>
    </div>
    <div>
      <h3>Categories:</h3>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <StatusTag text="Feature" type={StatusTagType.GREEN} />
        <StatusTag text="Bug" type={StatusTagType.RED} />
        <StatusTag text="Enhancement" type={StatusTagType.BLUE} />
        <StatusTag text="Documentation" type={StatusTagType.BLACK} />
      </div>
    </div>
  </div>
);
