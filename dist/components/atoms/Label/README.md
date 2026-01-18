# Label Component

A flexible text label component that supports different types (Heading or Paragraph) with their respective sizes, text styles, and alignments.

## Usage

```tsx
import { Label, LabelType, HeadingSize, ParagraphSize } from './Label';

// Basic usage
<Label text="Basic Label" type={LabelType.PARAGRAPH} />

// Heading with different sizes
<Label text="Large Heading" type={LabelType.HEADING} headingSize={HeadingSize.L} />
<Label text="Medium Heading" type={LabelType.HEADING} headingSize={HeadingSize.M} />
<Label text="Small Heading" type={LabelType.HEADING} headingSize={HeadingSize.S} />

// Paragraph with different sizes
<Label text="Paragraph Size 16" type={LabelType.PARAGRAPH} paragraphSize={ParagraphSize.SIZE_16} />
<Label text="Paragraph Size 12" type={LabelType.PARAGRAPH} paragraphSize={ParagraphSize.SIZE_12} />

// Bold text
<Label text="Bold Label" type={LabelType.PARAGRAPH} bold />

// Underlined text
<Label text="Underlined Label" type={LabelType.PARAGRAPH} underlined />

// Italic text
<Label text="Italic Label" type={LabelType.PARAGRAPH} italic />

// Text alignment
<Label text="Center Aligned Label" type={LabelType.PARAGRAPH} align="CENTER" />
<Label text="Right Aligned Label" type={LabelType.PARAGRAPH} align="RIGHT" />

// Combined styling
<Label 
  text="Combined Styling" 
  type={LabelType.PARAGRAPH}
  bold 
  italic 
  underlined 
  align="CENTER"
/>

// With click handler
<Label 
  text="Clickable Label" 
  type={LabelType.PARAGRAPH}
  onClick={(e) => console.log('Label clicked', e)}
/>

// Truncated text
<Label 
  text="This is a very long label text that will be truncated with an ellipsis when it exceeds the available width" 
  type={LabelType.PARAGRAPH}
  truncate
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `text` | string | - | Label text content |
| `type` | LabelType.HEADING \| LabelType.PARAGRAPH | - | Label type (required) |
| `headingSize` | HeadingSize.L \| HeadingSize.M \| HeadingSize.S | HeadingSize.M | Heading size (only applicable when type is HEADING) |
| `paragraphSize` | ParagraphSize.SIZE_36 \| ParagraphSize.SIZE_28 \| ParagraphSize.SIZE_20 \| ParagraphSize.SIZE_18 \| ParagraphSize.SIZE_16 \| ParagraphSize.SIZE_12 | ParagraphSize.SIZE_16 | Paragraph size (only applicable when type is PARAGRAPH) |
| `bold` | boolean | false | Whether the text should be bold |
| `underlined` | boolean | false | Whether the text should be underlined |
| `italic` | boolean | false | Whether the text should be italic |
| `align` | 'LEFT' \| 'CENTER' \| 'RIGHT' | 'LEFT' | Text alignment |
| `truncate` | boolean | false | Whether the text should be truncated with ellipsis if it overflows |
| `className` | string | '' | Additional CSS class |
| `onClick` | (event: MouseEvent<HTMLSpanElement>) => void | - | Click handler function |

## Text Styling

- **Bold**: Applies bold font weight to the text
- **Underlined**: Adds underline to the text
- **Italic**: Applies italic style to the text
- **Truncate**: Prevents text from wrapping and adds ellipsis (...) when text overflows its container

## Alignment

- **LEFT**: Aligns text to the left (default)
- **CENTER**: Centers the text
- **RIGHT**: Aligns text to the right

## Sizes

### Heading Sizes
- **L**: Large heading (2.25rem, line-height: 2.5rem)
- **M**: Medium heading (1.75rem, line-height: 2rem)
- **S**: Small heading (1.25rem, line-height: 1.5rem)

### Paragraph Sizes
- **SIZE_36**: 2.25rem, line-height: 2.5rem
- **SIZE_28**: 1.75rem, line-height: 2rem
- **SIZE_20**: 1.25rem, line-height: 1.5rem
- **SIZE_18**: 1.125rem, line-height: 1.5rem
- **SIZE_16**: 1rem, line-height: 1.25rem
- **SIZE_12**: 0.75rem, line-height: 1rem

## Testing

The Label component has comprehensive tests covering all its functionality. Run the tests with:

```bash
npm test
```

## Storybook

View the Label component in Storybook to see all variants and interact with it:

```bash
npm run storybook
```
