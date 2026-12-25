# Table Component

A flexible and feature-rich table component for displaying tabular data with advanced features for customization, interaction, and performance optimization.

## Features

- **Core Features**
  - Customizable columns with various width options (px, %, rem, auto)
  - Horizontal alignment options (left, center, right)
  - Sticky headers
  - Sortable columns

- **Advanced Features**
  - Pagination with customizable page sizes
  - Drag and drop reordering of rows
  - Filtering options

## Usage

### Basic Table

```jsx
import { Table } from '@/components/organisms/Table';

const columns = [
  { key: 'id', title: 'ID', width: '80px' },
  { key: 'name', title: 'Name', width: '30%' },
  { key: 'email', title: 'Email', width: 'auto' },
  { key: 'role', title: 'Role', width: '15%', align: 'center' }
];

const data = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  // ...more data
];

const MyComponent = () => (
  <Table 
    data={data} 
    columns={columns}
  />
);
```

### Table with Advanced Features

```jsx
import { Table } from '@/components/organisms/Table';

const MyAdvancedTable = () => (
  <Table 
    data={userData} 
    columns={[
      { key: 'id', title: 'ID', width: '80px', sortable: true },
      { key: 'name', title: 'Name', width: '30%', filterable: true },
      { key: 'email', title: 'Email', width: 'auto' },
      { key: 'role', title: 'Role', width: '15%', align: 'center' }
    ]}
    cellConfig={{
      defaultAlign: 'left'
    }}
    pagination={true}
    paginationConfig={{
      pageSize: 10,
      pageSizeOptions: [10, 20, 50, 100],
      showSizeChanger: true
    }}
    onClick={(record, index, cellInfo) => console.log('Cell clicked:', { record, index, cellInfo })}
    onSort={(sorter) => console.log('Sort changed:', sorter)}
    onFilter={(filters) => console.log('Filters changed:', filters)}
    onPageChange={(page, pageSize) => console.log('Page changed:', { page, pageSize })}
  />
);
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `Array<any>` | Required | Data to be displayed in the table |
| `columns` | `Array<TableColumn>` | Required | Column configuration |
| `cellConfig` | `object` | `{ defaultAlign: 'left' }` | Cell configuration |
| `pagination` | `boolean` | `false` | Whether to enable pagination |
| `dragAndDrop` | `boolean` | `false` | Whether to enable drag and drop for rows |
| `paginationConfig` | `object` | `{ pageSize: 10, pageSizeOptions: [10, 20, 50, 100], showSizeChanger: false }` | Pagination configuration |
| `onClick` | `function` | - | Click handler for table cells |
| `onSort` | `function` | - | Sort handler |
| `onFilter` | `function` | - | Filter handler |
| `onPageChange` | `function` | - | Page change handler |
| `onRowDrop` | `function` | - | Handle a positional row drop |
| `canDropRow` | `function` | - | Reject invalid drop targets |
| `onRowOrderChange` | `function` | - | Row order change handler |
| `className` | `string` | - | Additional class name |

### Dragging rows

Enable `dragAndDrop` and update the supplied data in the drop callback.
Use `onRowOrderChange(from, to)` for a flat list. For a tree, use
`onRowDrop(drop)` instead. It takes precedence when both are supplied.

The top, middle and bottom thirds of the target row correspond to
`before`, `inside` and `after`. The `RowDrop<Row>` object includes the
position, source and target records, and zero-based `sourceIndex` and
`targetIndex` on the visible page. Use record IDs when persisting changes.

The table rejects self-drops. Supply a pure `canDropRow(drop)` predicate
to reject descendants or other invalid destinations before highlighting
and again on drop. The caller owns the hierarchy and moves descendants.
See the Tree Drag And Drop story for an example.

### TableColumn Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `key` | `string` | Required | Unique key for the column |
| `title` | `string` | Required | Display title for the column |
| `width` | `string \| number` | - | Width of the column (px, %, rem, or "auto") |
| `align` | `'left' \| 'center' \| 'right'` | - | Horizontal alignment of the column content |
| `sortable` | `boolean` | `false` | Whether the column is sortable |
| `filterable` | `boolean` | `false` | Whether the column is filterable |

## Customization

The Table component can be customized using CSS variables:

```css
:root {
  --table-bg-color: #ffffff;
  --table-border-color: #e0e0e0;
  --table-header-bg-color: #f5f5f5;
  --table-row-border-color: #f0f0f0;
  --table-header-hover-bg-color: #e8e8e8;
  --table-pagination-bg-color: #f5f5f5;
  --table-pagination-button-bg-color: #ffffff;
  --table-pagination-button-border-color: #d9d9d9;
  --table-empty-text-color: #757575;
}
```

## Accessibility

The Table component follows accessibility best practices:
- Proper semantic structure
- Keyboard navigation support
- ARIA attributes for interactive elements
