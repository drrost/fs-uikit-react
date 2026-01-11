import {RootNavPanel, RootNavPanelProps} from './RootNavPanel';
import type {Story} from '@storybook/react';

export default {
  title: 'Organisms/RootNavPanel',
  component: RootNavPanel,
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional CSS class names',
    },
    logoAlt: {
      control: 'text',
      defaultValue: 'Logo',
      description: 'Alternative text for the logo',
    },
    logoImage: {
      control: 'text',
      description: 'Image source URL for the logo',
    },
    labelText: {
      control: 'text',
      description: 'Text for the label',
    },
    onLogoClick: {
      action: 'clicked',
      description: 'Function called when logo is clicked',
    },
  },
};

// Template for creating stories
const Template: Story<RootNavPanelProps> = (args: RootNavPanelProps) => <RootNavPanel {...args} />;

// Basic RootNavPanel story
export const Basic = Template.bind({});
Basic.args = {
  labelText: 'Company Name',
};

// RootNavPanel with custom logo
export const WithCustomLogo = Template.bind({});
WithCustomLogo.args = {
  labelText: 'Company Name',
  logoImage: 'https://via.placeholder.com/40/646cff/ffffff',
  logoAlt: 'Custom Company Logo',
};

// RootNavPanel with clickable logo
export const WithClickableLogo = Template.bind({});
WithClickableLogo.args = {
  labelText: 'Company Name',
  onLogoClick: () => { console.log('Logo clicked'); },
};

// RootNavPanel with custom class
export const WithCustomClass = Template.bind({});
WithCustomClass.args = {
  labelText: 'Company Name',
  className: 'custom-nav-panel',
};

// RootNavPanel with admin theme
export const AdminTheme = () => (
  <div className="admin-theme">
    <RootNavPanel 
      labelText="Admin Dashboard" 
      logoImage="https://via.placeholder.com/40/FFFFFF/FF5733"
    />
  </div>
);

// RootNavPanel with user theme
export const UserTheme = () => (
  <div className="user-theme">
    <RootNavPanel 
      labelText="User Portal" 
      logoImage="https://via.placeholder.com/40/FFFFFF/33A1FF"
    />
  </div>
);
