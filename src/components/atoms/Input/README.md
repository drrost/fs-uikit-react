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

## Examples by InputType

Below are concise examples for every available `InputType`.

```jsx
import { useState } from 'react';
import { Input, InputType } from 'components/atoms/Input';
```

- Text
```jsx
<Input 
  type={InputType.TEXT}
  placeholder="Your name"
  onChange={(e) => console.log('text:', e.target.value)}
/>
```

- Password
```jsx
<Input 
  type={InputType.PASSWORD}
  placeholder="Create password"
  onChange={(e) => console.log('password:', e.target.value)}
/>
```

- Email
```jsx
<Input 
  type={InputType.EMAIL}
  placeholder="example@domain.com"
  onChange={(e) => console.log('email:', e.target.value)}
/>
```

- Number
```jsx
<Input 
  type={InputType.NUMBER}
  placeholder="123"
  onChange={(e) => console.log('number:', e.target.value)}
/>
```

- Telephone
```jsx
<Input 
  type={InputType.TEL}
  placeholder="+1 555 000 1122"
  onChange={(e) => console.log('tel:', e.target.value)}
/>
```

- URL
```jsx
<Input 
  type={InputType.URL}
  placeholder="https://example.com"
  onChange={(e) => console.log('url:', e.target.value)}
/>
```

- Date
```jsx
<Input 
  type={InputType.DATE}
  placeholder="дд.мм.рррр"
  onChange={(e) => console.log('date:', e.target.value)}
/>
```

- Time
```jsx
<Input 
  type={InputType.TIME}
  placeholder="HH:MM"
  onChange={(e) => console.log('time:', e.target.value)}
/>
```

- Color Picker
```jsx
<Input 
  type={InputType.COLOR_PICKER}
  value="#ff0000"
  onChange={(e) => console.log('color:', e.target.value)}
/>
```

- Text Area
```jsx
<Input 
  type={InputType.TEXT_AREA}
  placeholder="Multiline text..."
  onChange={(e) => console.log('textarea:', e.target.value)}
/>
```

- Select
```jsx
import { useState } from 'react';

const [value, setValue] = useState('');

<Input
  type={InputType.SELECT}
  placeholder="Choose one"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  options={[
    { value: 'opt1', label: 'Option 1' },
    { value: 'opt2', label: 'Option 2' },
    { value: 'opt3', label: 'Option 3' },
  ]}
/>
```

- Select (searchable)
```jsx
<Input
  type={InputType.SELECT_SEARCHABLE}
  placeholder="Search and choose one"
  value={value}
  onChange={(e) => setValue(e.target.value)}
  options={[
    { value: 'kyiv', label: 'Kyiv' },
    { value: 'lviv', label: 'Lviv' },
  ]}
/>
```

Search is entered inside the field. Selecting an option closes the list.

- Multiselect
```jsx
import { useState } from 'react';

const [values, setValues] = useState([]);

<Input
  type={InputType.MULTISELECT}
  placeholder="Choose multiple"
  value={values}
  onChange={(e) => setValues(e.target.value)}
  options={[
    { value: 'red', label: 'Red' },
    { value: 'green', label: 'Green' },
    { value: 'blue', label: 'Blue' },
  ]}
/>
```

- Multiselect (searchable)
```jsx
import { useState } from 'react';

const [values, setValues] = useState([]);

<Input
  type={InputType.MULTISELECT_SEARCHABLE}
  placeholder="Search and choose"
  value={values}
  onChange={(e) => setValues(e.target.value)}
  options={[
    { value: 'kyiv', label: 'Kyiv' },
    { value: 'lviv', label: 'Lviv' },
    { value: 'odesa', label: 'Odesa' },
    { value: 'dnipro', label: 'Dnipro' },
  ]}
/>
```

Search appears after the selected chips, which remain visible while typing.
Overflowing chips are represented by `+N`. Choosing an option clears the search
and keeps the list open for the next selection.

Notes:
- `SELECT` and `SELECT_SEARCHABLE` expect a single `string` value.
- `MULTISELECT` and `MULTISELECT_SEARCHABLE` expect `string[]`.
- Provide `options` for all select types.
- Common props like `disabled`, `required`, `error`, `errorMessage`, and `className` work across all types.
