import {useState} from 'react';
import {TabItem, TabPanel, TabPanelProps} from './TabPanel';
import {StoryFn} from '@storybook/react/dist';

export default {
  title: 'Molecules/TabPanel',
  component: TabPanel,
  argTypes: {
    initialActiveTab: {
      control: 'text',
      description: 'Initial active tab ID (only used for initialization)',
    },
    onTabChange: { action: 'tab changed' },
  },
};

// Sample tab items for stories
const sampleTabs: TabItem[] = [
  {
    id: 'tab1',
    label: 'Tab 1',
  },
  {
    id: 'tab2',
    label: 'Tab 2',
  },
  {
    id: 'tab3',
    label: 'Tab 3',
  },
  {
    id: 'tab4',
    label: 'Disabled Tab',
    disabled: true,
  },
];

// Template for creating stories
const Template: StoryFn<TabPanelProps> = (args: TabPanelProps) => <TabPanel {...args} />;

// Basic TabPanel story
export const Default = Template.bind({});
Default.args = {
  tabs: sampleTabs,
};

export const WithCounters = Template.bind({});
WithCounters.args = {
  tabs: [
    { id: 'both', label: 'Both counters', count: 12, alertCount: 15 },
    { id: 'count', label: 'Count', count: 24 },
    { id: 'alert', label: 'Alert', alertCount: 123 },
    { id: 'zero', label: 'Zero', count: 0, alertCount: 0 },
    { id: 'none', label: 'No counters' },
    {
      id: 'disabled',
      label: 'Disabled',
      disabled: true,
      count: 8,
      alertCount: 2,
    },
  ],
};

// TabPanel with specific initial active tab
export const WithInitialActiveTab = Template.bind({});
WithInitialActiveTab.args = {
  tabs: sampleTabs,
  initialActiveTab: 'tab2',
};

// TabPanel with callback tracking
export const WithCallback = () => {
  const [lastSelectedTab, setLastSelectedTab] = useState(0);

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <strong>Last selected tab (via callback):</strong> {lastSelectedTab}
      </div>
      <TabPanel
        tabs={sampleTabs}
        initialActiveTab={0}
        onTabChange={(tabId) => { setLastSelectedTab(tabId); }}
      />
      <div style={{ marginTop: '20px' }}>
        <p>
          Note: The TabPanel now handles tab switching internally. 
          The callback is only used to notify about tab changes, not to control the active tab.
        </p>
      </div>
    </div>
  );
};

// TabPanel with many tabs
export const ManyTabs = Template.bind({});
ManyTabs.args = {
  tabs: [
    ...sampleTabs,
    {
      id: 'tab5',
      label: 'Tab 5',
    },
    {
      id: 'tab6',
      label: 'Tab 6',
    },
    {
      id: 'tab7',
      label: 'Tab 7',
    },
  ],
};

// TabPanel with custom content
export const CustomContent = Template.bind({});
CustomContent.args = {
  tabs: [
    {
      id: 'info',
      label: 'Information'
    },
    {
      id: 'settings',
      label: 'Settings'
    },
    {
      id: 'history',
      label: 'History'
    },
  ],
};
