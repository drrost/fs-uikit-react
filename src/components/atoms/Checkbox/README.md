# Checkbox Component

A flexible checkbox component that supports different variants, sizes, and states.

## Usage

```tsx
import { Checkbox, CheckboxSize, CheckboxVariant } from './Checkbox';

// Basic usage
<Checkbox label="Accept terms" />

// With variant
<Checkbox label="Accept terms" variant={CheckboxVariant.SECONDARY} />

// With size
<Checkbox label="Accept terms" size={CheckboxSize.LARGE} />

// Disabled state
<Checkbox label="Accept terms" disabled />

// Checked state (controlled)
<Checkbox 
  label="Accept terms" 
  checked={isChecked} 
  onChange={(e) => setIsChecked(e.target.checked)} 
/>

// Default checked (uncontrolled)
<Checkbox label="Accept terms" defaultChecked />

// Required checkbox
<Checkbox label="Accept terms" required />

// With rich content label
<Checkbox 
  label={
    <div>
      <span style={{ fontWeight: 'bold' }}>I agree to the </span>
      <a href="#terms">Terms and Conditions</a>
    </div>
  } 
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | ReactNode | - | Checkbox label |
| `checked` | boolean | - | Controlled checked state |
| `defaultChecked` | boolean | - | Default checked state (uncontrolled) |
| `name` | string | - | Input name attribute |
| `value` | string | - | Input value attribute |
| `disabled` | boolean | false | Whether the checkbox is disabled |
| `error` | boolean | false | Show the invalid state |
| `errorMessage` | string | - | Message shown below an invalid checkbox |
| `required` | boolean | false | Whether the checkbox is required |
| `variant` | CheckboxVariant | CheckboxVariant.PRIMARY | Checkbox style variant |
| `size` | CheckboxSize | CheckboxSize.MEDIUM | Checkbox size |
| `className` | string | '' | Additional CSS class |
| `onChange` | (event: ChangeEvent<HTMLInputElement>) => void | - | Change handler function |
| `id` | string | auto-generated | Checkbox ID (auto-generated if not provided) |

## Variants

- **Primary**: Light blue fill with a dark check mark
- **Secondary**: Gray checkbox for alternative styling

## Sizes

- **Small**: Compact checkbox for tight spaces
- **Medium**: Default 20 × 20 px checkbox
- **Large**: Larger checkbox for improved visibility or touch targets

## Accessibility

- Uses native `<input type="checkbox">` element for proper keyboard navigation
- Associates label with input using `htmlFor` attribute
- Properly handles disabled state
- Maintains focus styles for keyboard users
- Supports required attribute for form validation

## Testing

The Checkbox component has comprehensive tests covering all its functionality. Run the tests with:

```bash
npm test
```

## Storybook

View the Checkbox component in Storybook to see all variants and interact with it:

```bash
npm run storybook
```
