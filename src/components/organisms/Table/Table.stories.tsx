import React, {useState} from 'react';
import {Table, type RowDrop, TableColumn, TableProps} from './Table';
import {StatusTagType} from "../../molecules/StatusTag/StatusTag";
import {expect, fn, userEvent, within} from 'storybook/test';
import BookIcon from '../../../assets/icons/BookIcon';
import {Button} from '../../atoms/Button';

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
    cellConfig: {
      control: 'object',
      description: 'Cell configuration',
    },
    pagination: {
      control: 'boolean',
      description: 'Whether to enable pagination',
      defaultValue: false,
    },
    dragAndDrop: {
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

// Generate large datasets for table examples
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

// Table with pagination
export const WithPagination = Template.bind({});
WithPagination.args = {
  data: generateLargeDataset(50),
  columns: sampleColumns,
  pagination: true,
  paginationConfig: {
    pageSize: 10,
    pageSizeOptions: [5, 10, 20, 50],
    showSizeChanger: true,
  },
};

function PaginationAfterRemovalExample(args: TableProps) {
  const [data, setData] = useState(args.data);

  return (
    <div style={{width: '100%'}}>
      <Table {...args} data={data} />
      <Button
        title="Remove last row"
        onClick={() => setData(rows => rows.slice(0, -1))}
      />
    </div>
  );
}

export const PaginationAfterRemoval = PaginationAfterRemovalExample.bind({});
PaginationAfterRemoval.args = {
  data: sampleData,
  columns: sampleColumns,
  pagination: true,
  paginationConfig: {
    pageSize: 2,
    pageSizeOptions: [2, 5, 10],
    showSizeChanger: true,
  },
};
PaginationAfterRemoval.play = async ({canvasElement}) => {
  const canvas = within(canvasElement);
  const [previous, next] = canvas.getAllByRole('button', {name: ''});
  await userEvent.click(next);
  await userEvent.click(next);
  await expect(canvas.getByText('Charlie Brown')).toBeVisible();
  await userEvent.click(canvas.getByRole('button', {name: 'Remove last row'}));
  await expect(canvas.getByText('Сторінка 2 з 2')).toBeVisible();
  await expect(canvas.getByText('Bob Johnson')).toBeVisible();
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await userEvent.click(canvas.getByText('2', {selector: 'span'}));
  await userEvent.click(canvas.getByText('5', {selector: 'div'}));
  await expect(canvas.getByText('Сторінка 1 з 1')).toBeVisible();
  await expect(canvas.getByText('John Doe')).toBeVisible();

  for (let index = 0; index < 4; index += 1) {
    await userEvent.click(
      canvas.getByRole('button', {name: 'Remove last row'}),
    );
  }
  await expect(canvas.getByText('Сторінка 1 з 1')).toBeVisible();
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await expect(previous).toHaveAttribute('aria-disabled', 'true');
  await userEvent.click(canvas.getByText('5', {selector: 'span'}));
  await expect(canvas.queryByText('10')).not.toBeInTheDocument();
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

export function DragAndDrop() {
  const [rows, setRows] = useState(sampleData);
  return (
    <Table
      data={rows}
      columns={sampleColumns}
      dragAndDrop
      onRowOrderChange={(from, to) => {
        const next = rows.slice();
        const [row] = next.splice(from, 1);
        next.splice(to, 0, row);
        setRows(next);
      }}
    />
  );
}

const requirements = [
  {name: 'Risk management', depth: 0},
  {name: 'Risk register', depth: 1},
  {name: 'Create a risk', depth: 2},
  {name: 'Edit a risk', depth: 2},
  {name: 'Risk assessment', depth: 1},
  {name: 'Assess likelihood', depth: 2},
  {name: 'Assess impact', depth: 2},
  {name: 'Access management', depth: 0},
  {name: 'Assign roles', depth: 1},
  {name: 'User management', depth: 0},
];

function numberRows(rows: typeof requirements) {
  const path: number[] = [];
  return rows.map(row => {
    path.length = row.depth + 1;
    path[row.depth] = (path[row.depth] ?? 0) + 1;
    const root = String(path[0]).padStart(3, '0');
    const index = 'FR-' + [root, ...path.slice(1)].join('.');
    return {...row, index};
  });
}

type ExampleRow = ReturnType<typeof numberRows>[number];

function moveBranch(rows: ExampleRow[], drop: RowDrop<ExampleRow>) {
  const {source, sourceIndex, target, position} = drop;
  const next = rows.slice();
  let end = sourceIndex + 1;
  while (end < rows.length && rows[end].depth > source.depth) end++;
  const branch = next.splice(sourceIndex, end - sourceIndex);

  let at = next.indexOf(target);
  if (position !== 'before') {
    at++;
    while (at < next.length && next[at].depth > target.depth) at++;
  }
  const depth = target.depth + (position === 'inside' ? 1 : 0);
  next.splice(at, 0, ...branch.map(row => ({
    ...row,
    depth: depth + row.depth - source.depth,
  })));
  return numberRows(next);
}

export function TreeDragAndDrop() {
  const [rows, setRows] = useState(() => numberRows(requirements));
  return (
    <>
      <p>
        Drag a row by its name. Drop at the top or bottom to place the
        branch before or after another branch. Drop in the center to
        make it the last child. A branch cannot move into itself.
      </p>
      <Table
        data={rows}
        columns={[
          {key: 'index', title: 'Index', width: 180},
          {
            key: 'name',
            title: 'Requirement',
            render: (name, row: ExampleRow) => (
              <span style={{paddingInlineStart: row.depth * 24}}>
                {name}
              </span>
            ),
          },
        ]}
        dragAndDrop
        canDropRow={({source, target}: RowDrop<ExampleRow>) =>
          !target.index.startsWith(source.index + '.')
        }
        onRowDrop={drop => setRows(moveBranch(rows, drop))}
      />
    </>
  );
}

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
  pagination: true,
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
};
