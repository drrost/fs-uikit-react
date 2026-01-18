# Loading Component

A simple loading spinner component for displaying loading states throughout the application.

## Features

- Optional text display
- Customizable with additional className

## Usage

```jsx
import Loading from '@/components/molecules/Loading';

// Basic usage
<Loading text="Loading..." />

// Without text
<Loading />

// With custom className
<Loading text="Loading..." className="custom-loading" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| text | string | undefined | Optional text to display with the spinner |
| className | string | '' | Additional CSS class names |
