# Button Component

A flexible button component that supports different variants and states.

## Usage

```tsx
import { Button } from './Button';

// Basic usage
<Button title="Click me" />

// With variant
<Button variant="secondary" title="Secondary Button" />


// Disabled state
<Button disabled title="Disabled Button" />

// Loading state
<Button loading title="Loading Button" />

// As a submit button
<Button type="submit" title="Submit" />

// With click handler
<Button onClick={() => console.log('Button clicked')} title="Click me" />

// With icon
<Button
  icon={
    <svg width="16" height="16" viewBox="0 0 16 16">
      <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="currentColor" />
    </svg>
  }
  title="Button with Icon"
/>

// With icon and loading state
<Button
  loading
  icon={
    <svg width="16" height="16" viewBox="0 0 16 16">
      <path d="M8 0L6.59 1.41L12.17 7H0V9H12.17L6.59 14.59L8 16L16 8L8 0Z" fill="currentColor" />
    </svg>
  }
  title="Loading with Icon"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | - | Button content |
| `variant` | 'primary' \| 'secondary' \| 'destructive' | 'primary' | Button style variant |
| `disabled` | boolean | false | Whether the button is disabled |
| `loading` | boolean | false | Whether the button is in loading state |
| `type` | 'button' \| 'submit' \| 'reset' | 'button' | HTML button type |
| `className` | string | '' | Additional CSS class |
| `onClick` | () => void | - | Click handler function |
| `icon` | ReactNode | - | Optional icon to display in the button |

## Variants

- **Primary**: Main call-to-action buttons
- **Secondary**: Alternative actions
- **Destructive**: Buttons for actions that delete or remove data, typically red


## States

### Disabled
- Button appears faded (60% opacity)
- Cannot be clicked
- Hover effects are disabled

### Loading
- Shows a quarter rotating arc to the left of the button text and icon
- Button appears slightly faded (70% opacity)
- Cannot be clicked, but is not disabled (for accessibility reasons)
- Hover effects are disabled

### Icon
- When provided, the icon is displayed between the loading indicator and the text
- The order of elements is: loading indicator (if present) → icon (if present) → text
- Icons are automatically spaced with appropriate margins

## Accessibility

- Uses native `<button>` element for proper keyboard navigation
- Properly handles disabled state
- Maintains focus styles for keyboard users
- Loading state preserves accessibility while indicating processing

## Testing

The Button component has comprehensive tests covering all its functionality. Run the tests with:

```bash
npm test
```

## Storybook

View the Button component in Storybook to see all variants and interact with it:

```bash
npm run storybook
```
