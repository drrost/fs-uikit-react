import { jsx as _jsx } from "react/jsx-runtime";
import { render, screen } from '@testing-library/react';
import { HeadingSize, Label, LabelType, ParagraphSize, TextAlign } from './Label';
import { describe, expect, test } from 'vitest';
import '@testing-library/jest-dom';
describe('Label', () => {
    // Test rendering
    test('renders the label with text', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toBeInTheDocument();
    });
    // Test default sizes
    test('renders with default heading size when type is HEADING', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.HEADING }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--heading-M');
    });
    test('renders with default paragraph size when type is PARAGRAPH', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--paragraph-16');
    });
    // Test bold styling
    test('renders with bold class when bold is true', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, bold: true }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--bold');
    });
    // Test underlined styling
    test('renders with underlined class when underlined is true', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, underlined: true }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--underlined');
    });
    // Test italic styling
    test('renders with italic class when italic is true', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, italic: true }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--italic');
    });
    // Test truncate styling
    test('renders with truncate class when truncate is true', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, truncate: true }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--truncate');
    });
    test('does not render with truncate class when truncate is false', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, truncate: false }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).not.toHaveClass('fs-label--truncate');
    });
    // Test alignment
    test('renders with left alignment by default', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--align-left');
    });
    test('renders with center alignment when specified', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, align: TextAlign.CENTER }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--align-center');
    });
    test('renders with right alignment when specified', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, align: TextAlign.RIGHT }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--align-right');
    });
    // Test additional className
    test('includes additional className when provided', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, className: "custom-class" }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('custom-class');
    });
    // Test combined styling
    test('renders with combined styling classes', () => {
        render(_jsx(Label, { text: "Test Label", type: LabelType.PARAGRAPH, bold: true, italic: true, underlined: true, align: TextAlign.CENTER }));
        const labelElement = screen.getByText(/test label/i);
        expect(labelElement).toHaveClass('fs-label--bold');
        expect(labelElement).toHaveClass('fs-label--italic');
        expect(labelElement).toHaveClass('fs-label--underlined');
        expect(labelElement).toHaveClass('fs-label--align-center');
    });
    // Test Heading type
    test('renders with Heading type', () => {
        render(_jsx(Label, { text: "Heading Label", type: LabelType.HEADING }));
        const labelElement = screen.getByText(/heading label/i);
        expect(labelElement).toHaveClass('fs-label--heading');
    });
    // Test Heading sizes
    test('renders with Heading size L', () => {
        render(_jsx(Label, { text: "Heading Label L", type: LabelType.HEADING, headingSize: HeadingSize.L }));
        const labelElement = screen.getByText(/heading label l/i);
        expect(labelElement).toHaveClass('fs-label--heading-L');
    });
    test('renders with Heading size M', () => {
        render(_jsx(Label, { text: "Heading Label M", type: LabelType.HEADING, headingSize: HeadingSize.M }));
        const labelElement = screen.getByText(/heading label m/i);
        expect(labelElement).toHaveClass('fs-label--heading-M');
    });
    test('renders with Heading size S', () => {
        render(_jsx(Label, { text: "Heading Label S", type: LabelType.HEADING, headingSize: HeadingSize.S }));
        const labelElement = screen.getByText(/heading label s/i);
        expect(labelElement).toHaveClass('fs-label--heading-S');
    });
    // Test Paragraph type
    test('renders with Paragraph type', () => {
        render(_jsx(Label, { text: "Paragraph Label", type: LabelType.PARAGRAPH }));
        const labelElement = screen.getByText(/paragraph label/i);
        expect(labelElement).toHaveClass('fs-label--paragraph');
    });
    // Test Paragraph sizes
    test('renders with Paragraph size 36', () => {
        render(_jsx(Label, { text: "Paragraph Label 36", type: LabelType.PARAGRAPH, paragraphSize: ParagraphSize.SIZE_36 }));
        const labelElement = screen.getByText(/paragraph label 36/i);
        expect(labelElement).toHaveClass('fs-label--paragraph-36');
    });
    test('renders with Paragraph size 28', () => {
        render(_jsx(Label, { text: "Paragraph Label 28", type: LabelType.PARAGRAPH, paragraphSize: ParagraphSize.SIZE_28 }));
        const labelElement = screen.getByText(/paragraph label 28/i);
        expect(labelElement).toHaveClass('fs-label--paragraph-28');
    });
    test('renders with Paragraph size 20', () => {
        render(_jsx(Label, { text: "Paragraph Label 20", type: LabelType.PARAGRAPH, paragraphSize: ParagraphSize.SIZE_20 }));
        const labelElement = screen.getByText(/paragraph label 20/i);
        expect(labelElement).toHaveClass('fs-label--paragraph-20');
    });
    test('renders with Paragraph size 18', () => {
        render(_jsx(Label, { text: "Paragraph Label 18", type: LabelType.PARAGRAPH, paragraphSize: ParagraphSize.SIZE_18 }));
        const labelElement = screen.getByText(/paragraph label 18/i);
        expect(labelElement).toHaveClass('fs-label--paragraph-18');
    });
    test('renders with Paragraph size 16', () => {
        render(_jsx(Label, { text: "Paragraph Label 16", type: LabelType.PARAGRAPH, paragraphSize: ParagraphSize.SIZE_16 }));
        const labelElement = screen.getByText(/paragraph label 16/i);
        expect(labelElement).toHaveClass('fs-label--paragraph-16');
    });
    test('renders with Paragraph size 12', () => {
        render(_jsx(Label, { text: "Paragraph Label 12", type: LabelType.PARAGRAPH, paragraphSize: ParagraphSize.SIZE_12 }));
        const labelElement = screen.getByText(/paragraph label 12/i);
        expect(labelElement).toHaveClass('fs-label--paragraph-12');
    });
});
