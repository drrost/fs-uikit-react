# StatusTag Component

A molecular component for displaying status tags with different colors.

## Usage

```tsx
import { StatusTag, StatusTagType } from '@/components/molecules/StatusTag';

// Basic usage
<StatusTag text="Active" type={StatusTagType.GREEN} />

// With default type (GRAY)
<StatusTag text="Pending" />

// With different types
<StatusTag text="Error" type={StatusTagType.RED} />
<StatusTag text="Warning" type={StatusTagType.ORANGE} />
<StatusTag text="Info" type={StatusTagType.BLUE} />
<StatusTag text="Default" type={StatusTagType.BLACK} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| text | string | - | Text content of the status tag |
| type | StatusTagType | StatusTagType.GRAY | Type of the status tag which determines its color |
| className | string | '' | Optional additional className |

## Types

```tsx
enum StatusTagType {
  GREEN = 'GREEN',
  BLACK = 'BLACK',
  ORANGE = 'ORANGE',
  BLUE = 'BLUE',
  GRAY = 'GRAY',
  RED = 'RED'
}
```

## Styling

The component uses CSS modules for styling. The text color is white for all types except GRAY, which uses the `--label-color` CSS variable.
