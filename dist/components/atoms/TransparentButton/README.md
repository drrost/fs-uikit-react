# TransparentButton

A transparent button-like component (implemented as a div) with an icon and optional text.

## Features

- Icon on the left (20x20px)
- Optional text on the right (weight 700)
- 8px spacing between icon and text
- Same color for icon and text
- Three types: primary (#2C72DB), destructive (#E0091F), tertiary (#565656)
- Five states: enabled, hover, pressed, focus, disabled

## Usage

```tsx
import { TransparentButton, TransparentButtonVariant } from 'components/atoms/TransparentButton';
import GearIcon from 'assets/icons/GearIcon';

// Basic usage with text
<TransparentButton
  icon={<GearIcon />}
  title="Settings"
  onClick={() => console.log('Button clicked')}
/>

// Icon-only button
<TransparentButton
  icon={<GearIcon />}
  onClick={() => console.log('Button clicked')}
/>

// Different variants
<TransparentButton
  icon={<GearIcon />}
  title="Primary Button"
  variant={TransparentButtonVariant.PRIMARY}
/>

<TransparentButton
  icon={<GearIcon />}
  title="Destructive Button"
  variant={TransparentButtonVariant.DESTRUCTIVE}
/>

<TransparentButton
  icon={<GearIcon />}
  title="Tertiary Button"
  variant={TransparentButtonVariant.TERTIARY}
/>

// Disabled state
<TransparentButton
  icon={<GearIcon />}
  title="Disabled Button"
  disabled
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| icon | React.ReactNode | (required) | Icon to display on the left side of the component |
| title | string | undefined | Optional text to display on the right side of the icon |
| variant | TransparentButtonVariant | PRIMARY | Component variant (PRIMARY, DESTRUCTIVE, TERTIARY) |
| onClick | () => void | undefined | Optional click handler |
| className | string | '' | Optional additional className |
| disabled | boolean | false | Whether the component is disabled |
| type | 'button' \| 'submit' \| 'reset' | 'button' | Button type (kept for backward compatibility, not used in div implementation) |

## Accessibility

The component includes the following accessibility features:
- `role="button"` attribute to indicate that the div functions as a button
- Keyboard support for Enter and Space keys to activate the button
- `aria-disabled` attribute when the component is disabled
- `tabIndex` attribute to make the component focusable (when not disabled)
