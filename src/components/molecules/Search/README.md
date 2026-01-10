# Search Component

A molecule component that combines a Label and an Input for search functionality. The input field includes a magnifying glass icon for better visual indication of the search functionality.

## Usage

```jsx
import { Search } from 'components/molecules/Search';

function MyComponent() {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <Search
      label="Search"
      value={searchTerm}
      placeholder="Enter search term..."
      onChange={handleSearch}
    />
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| label | string | - | Label for the search field. If empty, the label container will have zero height |
| value | string | - | Input value |
| placeholder | string | - | Placeholder text for the search input |
| error | boolean | false | Whether the input has an error |
| errorMessage | string | - | Error message to display |
| onChange | function | - | Callback for value changes |
| className | string | '' | Optional additional className for the container |

The component also accepts all standard HTML input attributes except for 'size'.
