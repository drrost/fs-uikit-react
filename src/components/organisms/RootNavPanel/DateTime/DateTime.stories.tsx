import {DateTime, DateTimeProps} from './DateTime.tsx';

export default {
  title: 'Atoms/DateTime',
  component: DateTime,
  parameters: {
    layout: 'centered',
  },
};

const Template = (args: DateTimeProps) => <DateTime {...args} />;

export const Default = Template.bind({});
Default.args = {};

export const WithCustomClass = Template.bind({});
WithCustomClass.args = {
  className: 'custom-class',
};
