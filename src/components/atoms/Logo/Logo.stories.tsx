import {Logo, LogoProps} from './Logo';

export default {
  title: 'Atoms/Logo',
  component: Logo,
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional CSS class names',
    },
    alt: {
      control: 'text',
      defaultValue: 'Logo',
      description: 'Alternative text for the logo',
    },
    onClick: {
      action: 'clicked',
      description: 'Function called when logo is clicked',
    },
    image: {
      control: 'text',
      description: 'Image source URL for the logo',
    },
  },
};

// Template for creating stories
const Template = (args: LogoProps) => <Logo {...args} />;

// Basic logo story
export const Basic = Template.bind({});
Basic.args = {
  alt: 'Company Logo',
};

// Clickable logo story
export const Clickable = Template.bind({});
Clickable.args = {
  alt: 'Clickable Logo',
  onClick: () => { console.log('Logo clicked'); },
};

// Logo with custom class
export const WithCustomClass = Template.bind({});
WithCustomClass.args = {
  alt: 'Logo with custom class',
  className: 'custom-logo-class',
};

// Logo with custom image
export const WithImage = Template.bind({});
WithImage.args = {
  alt: 'Custom image logo',
  image: 'https://via.placeholder.com/40',
};

// Logo with custom image and click handler
export const WithImageAndClickHandler = Template.bind({});
WithImageAndClickHandler.args = {
  alt: 'Clickable custom image logo',
  image: 'https://via.placeholder.com/40/646cff/ffffff',
  onClick: () => { console.log('Logo with image clicked'); },
};
