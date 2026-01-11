import React, {useState} from 'react';
import {MenuItem, SideNav, SideNavProps} from './SideNav';
import type {StoryFn} from '@storybook/react';

export default {
  title: 'Organisms/SideNav',
  component: SideNav,
  argTypes: {
    menuItems: {
      control: 'object',
      description: 'Array of menu items',
    },
    headerText: {
      control: 'text',
      description: 'Header text',
    },
    headerIcon: {
      control: 'text',
      description: 'Header icon (React node)',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class names',
    },
    width: {
      control: 'text',
      description: 'Width of the SideNav',
      defaultValue: '250px',
    },
    collapsed: {
      control: 'boolean',
      description: 'Whether the SideNav is collapsed',
      defaultValue: false,
    },
    onToggleCollapse: {
      action: 'toggled',
      description: 'Callback when the collapse state changes',
    },
  },
};

// Sample icon component
const Icon = ({ children }: { children: React.ReactNode }) => (
  <div style={{ 
    width: '24px', 
    height: '24px', 
    display: 'flex', 
    alignItems: 'center', 
    justifyContent: 'center',
    backgroundColor: '#e0e0e0',
    borderRadius: '4px'
  }}>
    {children}
  </div>
);

// Sample menu items
const sampleMenuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <Icon>D</Icon>,
    active: true,
  },
  {
    id: 'users',
    label: 'Users',
    icon: <Icon>U</Icon>,
    subItems: [
      {
        id: 'users-list',
        label: 'User List',
        active: true,
      },
      {
        id: 'users-add',
        label: 'Add User',
      },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <Icon>S</Icon>,
    subItems: [
      {
        id: 'settings-general',
        label: 'General',
      },
      {
        id: 'settings-security',
        label: 'Security',
        subItems: [
          {
            id: 'settings-security-passwords',
            label: 'Passwords',
          },
          {
            id: 'settings-security-2fa',
            label: 'Two-Factor Auth',
            active: true,
          },
        ],
      },
      {
        id: 'settings-notifications',
        label: 'Notifications',
      },
    ],
  },
  {
    id: 'help',
    label: 'Help & Support',
    icon: <Icon>H</Icon>,
  },
];

// Template for creating stories
const Template: StoryFn<SideNavProps> = (args: SideNavProps) => (
  <div style={{ height: '500px', width: args.width || '250px' }}>
    <SideNav {...args} />
  </div>
);

// Basic SideNav story
export const Basic = Template.bind({});
Basic.args = {
  menuItems: sampleMenuItems,
};

// SideNav with header
export const WithHeader = Template.bind({});
WithHeader.args = {
  menuItems: sampleMenuItems,
  headerText: 'Navigation',
  headerIcon: <Icon>N</Icon>,
};

// SideNav with custom width
export const CustomWidth = Template.bind({});
CustomWidth.args = {
  menuItems: sampleMenuItems,
  headerText: 'Navigation',
  width: '300px',
};

// SideNav with custom theme
export const CustomTheme = () => (
  <div style={{ 
    height: '500px', 
    width: '250px',
    '--side-nav-bg-color': '#2c3e50',
    '--side-nav-border-color': '#34495e',
    '--side-nav-header-bg-color': '#34495e',
    '--side-nav-item-hover-bg-color': '#34495e',
    '--side-nav-item-active-bg-color': '#3498db',
    '--side-nav-submenu-bg-color': '#2c3e50',
    color: 'white',
  } as React.CSSProperties}>
    <SideNav 
      menuItems={sampleMenuItems}
      headerText="Dark Theme"
      headerIcon={<Icon>🌙</Icon>}
    />
  </div>
);

// SideNav in collapsed state
export const Collapsed = Template.bind({});
Collapsed.args = {
  menuItems: sampleMenuItems,
  headerText: "Navigation",
  headerIcon: <Icon>N</Icon>,
  collapsed: true,
};

// SideNav with an empty header
export const EmptyHeader = Template.bind({});
EmptyHeader.args = {
  menuItems: sampleMenuItems,
  // No headerText or headerIcon provided to test an empty header case
};

// SideNav with toggle functionality
export const Toggleable = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div style={{ 
      height: '500px', 
      width: '250px',
      position: 'relative',
      overflow: 'visible'
    }}>
      <SideNav 
        menuItems={sampleMenuItems}
        headerText="Navigation"
        headerIcon={<Icon>N</Icon>}
        collapsed={isCollapsed}
        onToggleCollapse={(collapsed) => { setIsCollapsed(collapsed); }}
      />
    </div>
  );
};
