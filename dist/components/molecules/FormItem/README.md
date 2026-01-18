# FormItem Component

A molecular component that combines Label and Input components to create form fields with labels.

## Features

- Combines Label and Input components for form fields
- Support for required fields with visual indicator (*)
- Support for disabled state
- Error state with custom error messages
- All input types supported by the Input component

## Usage

```jsx
import { FormItem } from 'components/molecules/FormItem';
import { InputType } from 'components/atoms/Input';

// Basic usage
<FormItem 
  label="Username"
  placeholder="Enter your username" 
  onChange={(e) => console.log(e.target.value)} 
/>

// With required field
<FormItem 
  label="Email"
  type={InputType.EMAIL}
  required={true}
  placeholder="example@domain.com"
/>

// With error state
<FormItem 
  label="Username"
  error={true}
  errorMessage="Username is already taken"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>



// Disabled state
<FormItem 
  label="Read-only field"
  disabled={true}
  value="This input is disabled"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | string | - | Label text for the form field |
| value | string | undefined | The input value |
| placeholder | string | undefined | Placeholder text |
| type | InputType | InputType.TEXT | Input type (text, password, email, etc.) |
| disabled | boolean | false | Whether the input is disabled |
| required | boolean | false | Whether the input is required |
| error | boolean | false | Whether the input has an error |
| errorMessage | string | undefined | Error message to display |
| onChange | function | undefined | Callback for value changes |
| className | string | '' | Additional CSS class names for the container |

Plus all standard HTML input attributes.

## Styling

The FormItem component uses CSS variables for theming:

- `--form-item-required-color`: Color for the required field indicator (default: #D32F2F)
- `--form-item-error-color`: Color for the label in error state (default: #D32F2F)

It also inherits all CSS variables from the Label and Input components.
