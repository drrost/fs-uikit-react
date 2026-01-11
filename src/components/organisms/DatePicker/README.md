# DatePicker Component

A date picker component that allows users to select a date either by typing directly into an input field or by selecting from a calendar popup. The date format is dd.MM.YYYY.

## Features

- Input field for manual date entry
- Calendar popup for visual date selection
- Date validation
- Support for required, disabled, and error states
- Customizable through props
- Follows the project's design system

## Usage

```tsx
import { DatePicker } from '@/components/organisms/DatePicker';
import { useState } from 'react';

const MyComponent = () => {
  const [date, setDate] = useState('');
  
  return (
    <DatePicker
      value={date}
      onChange={(newValue) => setDate(newValue)}
      placeholder="дд.мм.рррр"
      required={true}
    />
  );
};
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | string | - | Label for the date picker |
| value | string | - | Selected date value in dd.MM.YYYY format |
| placeholder | string | 'дд.мм.рррр' | Placeholder text |
| disabled | boolean | false | Whether the input is disabled |
| required | boolean | false | Whether the input is required |
| error | boolean | false | Whether the input has an error |
| errorMessage | string | - | Error message to display |
| onChange | (value: string) => void | - | Callback for value changes |
| className | string | '' | Optional additional className |

## Examples

### Basic Usage

```tsx
<DatePicker
  value={date}
  onChange={setDate}
/>
```

### With Validation

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  required={true}
  error={!isValidDate(date)}
  errorMessage="Please enter a valid date"
/>
```

### Disabled State

```tsx
<DatePicker
  value={date}
  onChange={setDate}
  disabled={true}
/>
```
