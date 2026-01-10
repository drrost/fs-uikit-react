# Input Component

A flexible and customizable input component for collecting user input.

## Features

- Multiple input types (text, password, email, number, etc.)
- Support for disabled state
- Support for required fields with visual indicator
- Error state with custom error messages
- Customizable styling through CSS variables

## Usage

```jsx
import { Input, InputType } from 'components/atoms/Input';

// Basic usage
<Input 
  placeholder="Enter your name" 
  onChange={(e) => console.log(e.target.value)} 
/>

// With required field
<Input 
  type={InputType.EMAIL}
  required={true}
  placeholder="example@domain.com"
/>

// With error state
<Input 
  error={true}
  errorMessage="Username is already taken"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>

// Disabled state
<Input 
  disabled={true}
  value="This input is disabled"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | string | undefined | The input value |
| placeholder | string | undefined | Placeholder text |
| type | InputType | InputType.TEXT | Input type (text, password, email, etc.) |
| disabled | boolean | false | Whether the input is disabled |
| required | boolean | false | Whether the input is required |
| error | boolean | false | Whether the input has an error |
| errorMessage | string | undefined | Error message to display |
| onChange | function | undefined | Callback for value changes |
| className | string | '' | Additional CSS class names |

Plus all standard HTML input attributes.
