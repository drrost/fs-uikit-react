# Logo Component

A simple logo component with fixed dimensions of 40x40 pixels.

## Usage

```tsx
import { Logo } from 'src/components/atoms/Logo';

// Basic usage
<Logo />

// With alt text
<Logo alt="Company Logo" />

// With click handler
<Logo onClick={() => console.log('Logo clicked')} />

// With custom class
<Logo className="custom-logo-class" />

// With custom image
<Logo image="path/to/logo.png" alt="Company Logo" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | string | '' | Additional CSS class names |
| alt | string | 'Logo' | Alternative text for the logo |
| onClick | () => void | undefined | Function called when logo is clicked |
| image | string | undefined | Image source URL for the logo. If not provided, a default SVG logo will be used |

## Styling

The logo has fixed dimensions of 40x40 pixels. You can customize the appearance by overriding the CSS variables:

```css
:root {
  --focus-color: #646cff; /* Color for focus outline */
}
```

## Accessibility

- The logo includes an `aria-label` attribute for screen readers
- When clickable, it has proper focus styling and keyboard navigation support
