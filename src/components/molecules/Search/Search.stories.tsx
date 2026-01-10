import {Meta, StoryObj} from '@storybook/react/dist';
import {Search} from './Search';

const meta: Meta<typeof Search> = {
  title: 'Molecules/Search',
  component: Search,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    error: { control: 'boolean' },
    errorMessage: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Search>;

export const Default: Story = {
  args: {
    label: 'Search',
    placeholder: 'Enter search term...',
  },
};

export const WithValue: Story = {
  args: {
    label: 'Search',
    value: 'React',
    placeholder: 'Enter search term...',
  },
};

export const WithError: Story = {
  args: {
    label: 'Search',
    error: true,
    errorMessage: 'Invalid search term',
    placeholder: 'Enter search term...',
  },
};

export const WithoutLabel: Story = {
  args: {
    label: '',
    placeholder: 'Search without label...',
  },
};
