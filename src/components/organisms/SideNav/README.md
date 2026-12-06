# SideNav Component

A navigation component that displays a vertical menu with collapsible sub-menus.

## Features

- Vertical navigation menu with support for nested items
- Collapsible sub-menus
- Support for icons in menu items
- Active state for menu items
- Automatic expansion of all ancestors of active items
- Optional header with text and icon
- Customizable width
- Themeable with CSS variables

## Usage

```jsx
import { SideNav } from '../../components/organisms/SideNav';

const menuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <DashboardIcon />,
    active: true,
  },
  {
    id: 'users',
    label: 'Users',
    icon: <UsersIcon />,
    subItems: [
      {
        id: 'users-list',
        label: 'User List',
      },
      {
        id: 'users-add',
        label: 'Add User',
      },
    ],
  },
  // More menu items...
];

const MyComponent = () => (
  <SideNav 
    menuItems={menuItems}
    headerText="Navigation"
    headerIcon={<NavIcon />}
    width="250px"
  />
);
```

## Props

Set `active: true` on the item matching the current route. Its parent menus
open automatically on mount and when `menuItems` changes, including after
a page reload. Users can still collapse these menus manually.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| menuItems | MenuItem[] | required | Array of menu items |
| headerText | string | undefined | Optional header text |
| headerIcon | ReactNode | undefined | Optional header icon |
| className | string | '' | Optional additional className |
| width | string | '250px' | Optional width of the SideNav |

### MenuItem Type

```typescript
type MenuItem = {
  id: string;           // Unique identifier for the menu item
  label: string;        // Display text for the menu item
  icon?: ReactNode;     // Optional icon for the menu item
  onClick?: () => void; // Optional click handler for the menu item
  subItems?: MenuItem[]; // Optional sub-menu items
  active?: boolean;     // Whether the menu item is active
};
```

## Theming

The SideNav component can be themed using CSS variables:

```css
:root {
  --side-nav-bg-color: #f5f5f5;
  --side-nav-border-color: #e0e0e0;
  --side-nav-header-bg-color: #ffffff;
  --side-nav-item-hover-bg-color: #e8e8e8;
  --side-nav-item-active-bg-color: #e0e0e0;
  --side-nav-submenu-bg-color: #f0f0f0;
}
```

## Examples

See the Storybook stories for examples of how to use the SideNav component.
