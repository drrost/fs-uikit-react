import {
  HeadingSize,
  Label,
  LabelProps,
  LabelType,
  ParagraphSize,
  TextAlign
} from './Label';
import type {StoryFn} from '@storybook/react/dist';

export default {
  title: 'Atoms/Label',
  component: Label,
  argTypes: {
    text: {
      control: 'text',
      defaultValue: 'Label Text',
    },
    type: {
      control: { type: 'select', options: [LabelType.HEADING, LabelType.PARAGRAPH] },
      defaultValue: LabelType.PARAGRAPH,
    },
    headingSize: {
      control: { type: 'select', options: [HeadingSize.L, HeadingSize.M, HeadingSize.S] },
      defaultValue: HeadingSize.M,
      if: { arg: 'type', eq: LabelType.HEADING },
    },
    paragraphSize: {
      control: { 
        type: 'select', 
        options: [
          ParagraphSize.SIZE_36, 
          ParagraphSize.SIZE_28, 
          ParagraphSize.SIZE_20, 
          ParagraphSize.SIZE_18, 
          ParagraphSize.SIZE_16, 
          ParagraphSize.SIZE_12
        ] 
      },
      defaultValue: ParagraphSize.SIZE_16,
      if: { arg: 'type', eq: LabelType.PARAGRAPH },
    },
    bold: {
      control: 'boolean',
      defaultValue: false,
    },
    underlined: {
      control: 'boolean',
      defaultValue: false,
    },
    italic: {
      control: 'boolean',
      defaultValue: false,
    },
    align: {
      control: { type: 'select', options: [TextAlign.LEFT, TextAlign.CENTER, TextAlign.RIGHT] },
      defaultValue: TextAlign.LEFT,
    },
    truncate: {
      control: 'boolean',
      defaultValue: false,
    },
  },
};

// Template for creating stories
const Template: StoryFn<LabelProps> = (args: LabelProps) => <Label {...args} />;

// Basic label story
export const Basic = Template.bind({});
Basic.args = {
  text: 'Basic Label',
  type: LabelType.PARAGRAPH,
};

// Bold text story
export const Bold = Template.bind({});
Bold.args = {
  text: 'Bold Label',
  type: LabelType.PARAGRAPH,
  bold: true,
};

// Underlined text story
export const Underlined = Template.bind({});
Underlined.args = {
  text: 'Underlined Label',
  type: LabelType.PARAGRAPH,
  underlined: true,
};

// Italic text story
export const Italic = Template.bind({});
Italic.args = {
  text: 'Italic Label',
  type: LabelType.PARAGRAPH,
  italic: true,
};

// Truncate text story
export const Truncate = Template.bind({});
Truncate.args = {
  text: 'This is a very long label text that will be truncated with an ellipsis when it exceeds the available width of its containerThis is a very long label text that will be truncated with an ellipsis when it exceeds the available width of its containerThis is a very long label text that will be truncated with an ellipsis when it exceeds the available width of its container',
  truncate: true,
};

// Heading size stories
export const HeadingL = Template.bind({});
HeadingL.args = {
  text: 'Heading Size L',
  type: LabelType.HEADING,
  headingSize: HeadingSize.L,
};

export const HeadingM = Template.bind({});
HeadingM.args = {
  text: 'Heading Size M',
  type: LabelType.HEADING,
  headingSize: HeadingSize.M,
};

export const HeadingS = Template.bind({});
HeadingS.args = {
  text: 'Heading Size S',
  type: LabelType.HEADING,
  headingSize: HeadingSize.S,
};

// Paragraph size stories
export const Paragraph36 = Template.bind({});
Paragraph36.args = {
  text: 'Paragraph Size 36',
  type: LabelType.PARAGRAPH,
  paragraphSize: ParagraphSize.SIZE_36,
};

export const Paragraph28 = Template.bind({});
Paragraph28.args = {
  text: 'Paragraph Size 28',
  type: LabelType.PARAGRAPH,
  paragraphSize: ParagraphSize.SIZE_28,
};

export const Paragraph20 = Template.bind({});
Paragraph20.args = {
  text: 'Paragraph Size 20',
  type: LabelType.PARAGRAPH,
  paragraphSize: ParagraphSize.SIZE_20,
};

export const Paragraph18 = Template.bind({});
Paragraph18.args = {
  text: 'Paragraph Size 18',
  type: LabelType.PARAGRAPH,
  paragraphSize: ParagraphSize.SIZE_18,
};

export const Paragraph16 = Template.bind({});
Paragraph16.args = {
  text: 'Paragraph Size 16',
  type: LabelType.PARAGRAPH,
  paragraphSize: ParagraphSize.SIZE_16,
};

export const Paragraph12 = Template.bind({});
Paragraph12.args = {
  text: 'Paragraph Size 12',
  type: LabelType.PARAGRAPH,
  paragraphSize: ParagraphSize.SIZE_12,
};

// Alignment stories
export const CenterAligned = () => (
  <div style={{ width: '100%' }}>
      <Label
      paragraphSize={ParagraphSize.SIZE_36}
      text="Center Aligned Label 36"
      align={TextAlign.CENTER}
    />
  </div>
);

export const RightAligned = () => (
  <div style={{ width: '100%' }}>
    <Label 
      text="Right Aligned Label" 
      type={LabelType.PARAGRAPH} 
      align={TextAlign.RIGHT} 
    />
  </div>
);

// Combined styling story
export const CombinedStyling = Template.bind({});
CombinedStyling.args = {
  text: 'Combined Styling Label',
  type: LabelType.PARAGRAPH,
  bold: true,
  italic: true,
  underlined: true,
  align: TextAlign.CENTER,
};

// Heading examples
export const HeadingLabels = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Label text="Heading Size L" type={LabelType.HEADING} headingSize={HeadingSize.L} />
    <Label text="Heading Size M" type={LabelType.HEADING} headingSize={HeadingSize.M} />
    <Label text="Heading Size S" type={LabelType.HEADING} headingSize={HeadingSize.S} />
  </div>
);

// Paragraph examples
export const ParagraphLabels = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Label text="Paragraph Size 36" type={LabelType.PARAGRAPH} paragraphSize={ParagraphSize.SIZE_36} />
    <Label text="Paragraph Size 28" type={LabelType.PARAGRAPH} paragraphSize={ParagraphSize.SIZE_28} />
    <Label text="Paragraph Size 20" type={LabelType.PARAGRAPH} paragraphSize={ParagraphSize.SIZE_20} />
    <Label text="Paragraph Size 18" type={LabelType.PARAGRAPH} paragraphSize={ParagraphSize.SIZE_18} />
    <Label text="Paragraph Size 16" type={LabelType.PARAGRAPH} paragraphSize={ParagraphSize.SIZE_16} />
    <Label text="Paragraph Size 12" type={LabelType.PARAGRAPH} paragraphSize={ParagraphSize.SIZE_12} />
  </div>
);

// Example with multiple labels
export const MultipleLabels = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <Label text="Regular Label" type={LabelType.PARAGRAPH} />
    <Label text="Bold Label" type={LabelType.PARAGRAPH} bold={true} />
    <Label text="Underlined Label" type={LabelType.PARAGRAPH} underlined={true} />
    <Label text="Italic Label" type={LabelType.PARAGRAPH} italic={true} />
    <Label text="Center Aligned" type={LabelType.PARAGRAPH} align={TextAlign.CENTER} />
    <Label text="Right Aligned" type={LabelType.PARAGRAPH} align={TextAlign.RIGHT} />
  </div>
);

// Theme examples
export const ThemeExamples = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
    <div>
      <h3>Default Theme</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
        <Label text="Default Theme Label" type={LabelType.PARAGRAPH} />
        <Label text="Default Theme Heading" type={LabelType.HEADING} headingSize={HeadingSize.M} />
      </div>
    </div>

    <div className="admin-theme">
      <h3>Admin Theme</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
        <Label text="Admin Theme Label" type={LabelType.PARAGRAPH} />
        <Label text="Admin Theme Heading" type={LabelType.HEADING} headingSize={HeadingSize.M} />
      </div>
    </div>

    <div className="user-theme">
      <h3>User Theme</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
        <Label text="User Theme Label" type={LabelType.PARAGRAPH} />
        <Label text="User Theme Heading" type={LabelType.HEADING} headingSize={HeadingSize.M} />
      </div>
    </div>
  </div>
);
