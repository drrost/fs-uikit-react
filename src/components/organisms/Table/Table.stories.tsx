import React, {useState} from 'react';
import {Table, TableColumn, TableProps} from './Table';
import {StatusTagType} from "../../molecules/StatusTag/StatusTag";
import {expect, fn, userEvent, within} from 'storybook/test';
import BookIcon from '../../../assets/icons/BookIcon';

export default {
  title: 'Organisms/Table',
  component: Table,
  parameters: { layout: 'padded' },
  argTypes: {
    data: {
      control: 'object',
      description: 'Data to be displayed in the table',
    },
    columns: {
      control: 'object',
      description: 'Column configuration',
    },
    sticky: {
      control: 'boolean',
      description: 'Whether the header should be sticky',
      defaultValue: false,
    },
    cellConfig: {
      control: 'object',
      description: 'Cell configuration',
    },
    enableVirtualization: {
      control: 'boolean',
      description: 'Whether to enable virtualization for large datasets',
      defaultValue: false,
    },
    enablePagination: {
      control: 'boolean',
      description: 'Whether to enable pagination',
      defaultValue: false,
    },
    enableDragAndDrop: {
      control: 'boolean',
      description: 'Whether to enable drag and drop for rows',
      defaultValue: false,
    },
    paginationConfig: {
      control: 'object',
      description: 'Pagination configuration',
    },
    className: {
      control: 'text',
      description: 'Additional CSS class names',
    },
  },
};

// Sample columns
const sampleColumns: TableColumn[] = [
  {
    key: 'id',
    title: 'ID',
    width: '80px',
    align: 'center',
  },
  {
    key: 'name',
    title: 'Name',
    width: '30%',
    align: 'left',
  },
  {
    key: 'email',
    title: 'Email',
    width: 'auto',
    align: 'left',
  },
  {
    key: 'role',
    title: 'Role',
    width: '15%',
    align: 'left',
  },
];

// Sample data
const sampleData = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    role: 'User',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    role: 'Editor',
  },
  {
    id: 4,
    name: 'Alice Williams',
    email: 'alice.williams@example.com',
    role: 'User',
  },
  {
    id: 5,
    name: 'Charlie Brown',
    email: 'charlie.brown@example.com',
    role: 'Admin',
  },
];

// Generate large dataset for virtualization example
const generateLargeDataset = (count: number) => {
  const result = [];
  for (let i = 0; i < count; i++) {
    result.push({
      id: i + 1,
      name: `User ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: i % 3 === 0 ? 'Admin' : i % 3 === 1 ? 'Editor' : 'User',
    });
  }
  return result;
};

// Template for creating stories
const Template = (args: TableProps) => (
  <div style={{ width: '100%', height: '400px' }}>
    <Table {...args} />
  </div>
);

// Basic Table story
export const Basic = Template.bind({});
Basic.args = {
  data: sampleData,
  columns: sampleColumns,
};

// Table with a custom row action
export const WithRowActions = Template.bind({});
WithRowActions.args = {
  data: sampleData,
  columns: sampleColumns,
  rowActions: [
    {
      key: 'archive',
      title: 'Archive',
      icon: <BookIcon width="20" height="20" />,
      onClick: fn(),
    },
  ],
};
WithRowActions.play = async ({canvasElement, args}) => {
  const canvas = within(canvasElement);
  await userEvent.hover(canvas.getByText('Jane Smith'));
  await userEvent.click(canvas.getByRole('button', {name: 'Archive'}));
  await expect(args.rowActions[0].onClick)
    .toHaveBeenCalledWith(sampleData[1], 1);
};

// Table with sticky header
export const StickyHeader = Template.bind({});
StickyHeader.args = {
  data: sampleData,
  columns: sampleColumns,
  sticky: true,
};

// Table with pagination
export const WithPagination = Template.bind({});
WithPagination.args = {
  data: generateLargeDataset(50),
  columns: sampleColumns,
  enablePagination: true,
  paginationConfig: {
    pageSize: 10,
    pageSizeOptions: [5, 10, 20, 50],
    showSizeChanger: true,
  },
};

// Table with sortable columns
export const Sortable = Template.bind({});
Sortable.args = {
  data: sampleData,
  columns: sampleColumns.map(column => ({
    ...column,
    sortable: true,
  })),
  onSort: (sorter) => { console.log('Sort changed:', sorter); },
};

// Table with virtualization
export const Virtualized = Template.bind({});
Virtualized.args = {
  data: generateLargeDataset(1000),
  columns: sampleColumns,
  enableVirtualization: true,
};

// Table with drag and drop
export const DragAndDrop = Template.bind({});
DragAndDrop.args = {
  data: sampleData,
  columns: sampleColumns,
  enableDragAndDrop: true,
  onRowOrderChange: (oldIndex, newIndex) => { console.log(`Moved row from ${oldIndex} to ${newIndex}`); },
};

// Loading table
export const Loading = Template.bind({});
Loading.args = {
  data: [],
  columns: sampleColumns,
  loading: true,
};

// Empty table
export const Empty = Template.bind({});
Empty.args = {
  data: [],
  columns: sampleColumns,
};

// Interactive table with click handling
export const Interactive = () => {
  const [selectedRow, setSelectedRow] = useState<any | null>(null);

  const handleClick = (record: any) => {
    setSelectedRow(record);
  };

  return (
    <div style={{ width: '100%' }}>
      <Table 
        data={sampleData}
        columns={sampleColumns}
        onClick={(record) => { handleClick(record); }}
      />
      {selectedRow && (
        <div style={{ marginTop: '16px', padding: '8px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
          <h3>Selected Row:</h3>
          <pre>{JSON.stringify(selectedRow, null, 2)}</pre>
        </div>
      )}
    </div>
  );
};

// Table with custom theme
export const CustomTheme = () => (
  <div style={{ 
    width: '100%',
    '--table-bg-color': '#2c3e50',
    '--table-border-color': '#34495e',
    '--table-header-bg-color': '#34495e',
    '--table-row-border-color': '#3d566e',
    '--table-header-hover-bg-color': '#3d566e',
    '--table-pagination-bg-color': '#34495e',
    '--table-pagination-button-bg-color': '#3d566e',
    '--table-pagination-button-border-color': '#2c3e50',
    '--table-empty-text-color': '#ecf0f1',
    color: 'white',
  } as React.CSSProperties}>
    <Table 
      data={sampleData}
      columns={sampleColumns}
      sticky={true}
    />
  </div>
);

// Table with all features enabled
export const AllFeatures = Template.bind({});
AllFeatures.args = {
  data: generateLargeDataset(100),
  columns: sampleColumns.map(column => ({
    ...column,
    sortable: true,
    filterable: true,
  })),
  sticky: true,
  enablePagination: true,
  enableVirtualization: true,
  paginationConfig: {
    pageSize: 10,
    pageSizeOptions: [5, 10, 20, 50],
    showSizeChanger: true,
  },
  onClick: (record, index, cellInfo) => { console.log('Cell clicked:', { record, index, cellInfo }); },
  onSort: (sorter) => { console.log('Sort changed:', sorter); },
  onFilter: (filters) => { console.log('Filters changed:', filters); },
  onPageChange: (page, pageSize) => { console.log('Page changed:', { page, pageSize }); },
};

// Sample data with status values
const statusSampleData = [
  {
    id: 1,
    name: 'Project Alpha',
    status: StatusTagType.GREEN,
    description: 'Completed successfully',
  },
  {
    id: 2,
    name: 'Project Beta',
    status: StatusTagType.BLUE,
    description: 'In progress',
  },
  {
    id: 3,
    name: 'Project Gamma',
    status: StatusTagType.ORANGE,
    description: 'Needs attention',
  },
  {
    id: 4,
    name: 'Project Delta',
    status: StatusTagType.RED,
    description: 'Critical issues',
  },
  {
    id: 5,
    name: 'Project Epsilon',
    status: StatusTagType.GRAY,
    description: 'Not started',
  },
  {
    id: 6,
    name: 'Project Zeta',
    status: StatusTagType.BLACK,
    description: 'Cancelled',
  },
  {
    id: 7,
    name: 'Project Eta',
    status: { text: 'Custom Status', type: StatusTagType.BLUE },
    description: 'Custom status example',
  },
];

// Columns with a Status column
const statusColumns: TableColumn[] = [
  {
    key: 'id',
    title: 'ID',
    width: '80px',
    align: 'center',
  },
  {
    key: 'name',
    title: 'Project Name',
    width: '30%',
    align: 'left',
  },
  {
    key: 'status',
    title: 'Status',
    width: '20%',
    align: 'center',
    type: 'Status',
  },
  {
    key: 'description',
    title: 'Description',
    width: 'auto',
    align: 'left',
  },
];

// Table with Status column
export const WithStatusColumn = Template.bind({});
WithStatusColumn.args = {
  data: statusSampleData,
  columns: statusColumns,
  sticky: true,
};

// Example removed as statusText property is no longer supported

// Sample data with cell-specific status text
const cellSpecificStatusData = [
  {
    id: 1,
    name: 'Project Alpha',
    status: { text: 'Completed', type: StatusTagType.GREEN },
    description: 'Completed successfully',
  },
  {
    id: 2,
    name: 'Project Beta',
    status: { text: 'In Progress', type: StatusTagType.BLUE },
    description: 'In progress',
  },
  {
    id: 3,
    name: 'Project Gamma',
    status: { text: 'Warning', type: StatusTagType.ORANGE },
    description: 'Needs attention',
  },
  {
    id: 4,
    name: 'Project Delta',
    status: { text: 'Critical', type: StatusTagType.RED },
    description: 'Critical issues',
  },
  {
    id: 5,
    name: 'Project Epsilon',
    // This one will use the value itself as both text and type
    status: StatusTagType.GRAY,
    description: 'Not started',
  },
  {
    id: 6,
    name: 'Project Zeta',
    // This one will use the value itself as both text and type
    status: StatusTagType.BLACK,
    description: 'Cancelled',
  },
];

// Columns with a Status column
const mixedStatusColumns: TableColumn[] = [
  {
    key: 'id',
    title: 'ID',
    width: '80px',
    align: 'center',
  },
  {
    key: 'name',
    title: 'Project Name',
    width: '30%',
    align: 'left',
  },
  {
    key: 'status',
    title: 'Status',
    width: '20%',
    align: 'center',
    type: 'Status',
  },
  {
    key: 'description',
    title: 'Description',
    width: 'auto',
    align: 'left',
  },
];

// Table with cell-specific status text
export const WithCellSpecificStatusText = Template.bind({});
WithCellSpecificStatusText.args = {
  data: cellSpecificStatusData,
  columns: mixedStatusColumns,
  sticky: true,
};

// Sample data for alignment demonstration
const alignmentStatusData = [
  {
    id: 1,
    name: 'Left Aligned',
    statusLeft: { text: 'Left', type: StatusTagType.GREEN },
    statusCenter: { text: 'Center', type: StatusTagType.BLUE },
    statusRight: { text: 'Right', type: StatusTagType.ORANGE },
  },
  {
    id: 2,
    name: 'Different Types',
    statusLeft: { text: 'Success', type: StatusTagType.GREEN },
    statusCenter: { text: 'Info', type: StatusTagType.BLUE },
    statusRight: { text: 'Warning', type: StatusTagType.ORANGE },
  },
  {
    id: 3,
    name: 'More Examples',
    statusLeft: { text: 'Approved', type: StatusTagType.GREEN },
    statusCenter: { text: 'Pending', type: StatusTagType.GRAY },
    statusRight: { text: 'Rejected', type: StatusTagType.RED },
  },
];

// Columns with different alignments for StatusTag
const alignmentStatusColumns: TableColumn[] = [
  {
    key: 'id',
    title: 'ID',
    width: '80px',
    align: 'center',
  },
  {
    key: 'name',
    title: 'Name',
    width: '20%',
    align: 'left',
  },
  {
    key: 'statusLeft',
    title: 'Left Aligned',
    width: '20%',
    align: 'left',
    type: 'Status',
  },
  {
    key: 'statusCenter',
    title: 'Center Aligned',
    width: '20%',
    align: 'center',
    type: 'Status',
  },
  {
    key: 'statusRight',
    title: 'Right Aligned',
    width: '20%',
    align: 'right',
    type: 'Status',
  },
];

// Table with different alignments for StatusTag
export const StatusTagAlignment = Template.bind({});
StatusTagAlignment.args = {
  data: alignmentStatusData,
  columns: alignmentStatusColumns,
  sticky: true,
};
