import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {Checkbox} from './Checkbox';
import {CheckboxSize} from "@/components/atoms/Checkbox/CheckboxSize.tsx";
import {CheckboxVariant} from "@/components/atoms/Checkbox/CheckboxVariant.tsx";

describe('Checkbox', () => {
  // Test rendering
  test('renders the checkbox with label', () => {
    render(<Checkbox label="Test Checkbox" />);
    const labelElement = screen.getByText(/test checkbox/i);
    expect(labelElement).toBeInTheDocument();
    
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toBeInTheDocument();
  });

  // Test change handler
  test('calls onChange when clicked', () => {
    const handleChange = jest.fn();
    render(<Checkbox label="Test Checkbox" onChange={handleChange} />);
    const checkboxElement = screen.getByRole('checkbox');
    
    fireEvent.click(checkboxElement);
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  // Test disabled state
  test('does not call onChange when disabled', () => {
    const handleChange = jest.fn();
    render(<Checkbox label="Test Checkbox" onChange={handleChange} disabled />);
    const checkboxElement = screen.getByRole('checkbox');
    
    expect(checkboxElement).toBeDisabled();
    fireEvent.click(checkboxElement);
    expect(handleChange).not.toHaveBeenCalled();
  });

  // Test checked state
  test('renders with checked state when specified', () => {
    render(<Checkbox label="Test Checkbox" checked />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toBeChecked();
  });

  // Test defaultChecked state
  test('renders with defaultChecked state when specified', () => {
    render(<Checkbox label="Test Checkbox" defaultChecked />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toBeChecked();
  });

  // Test variants
  test('renders with primary variant by default', () => {
    render(<Checkbox label="Test Checkbox" />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toHaveClass('fs-checkbox--primary');
  });

  test('renders with secondary variant when specified', () => {
    render(<Checkbox label="Test Checkbox" variant={CheckboxVariant.SECONDARY} />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toHaveClass('fs-checkbox--secondary');
  });

  // Test sizes
  test('renders with medium size by default', () => {
    render(<Checkbox label="Test Checkbox" />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toHaveClass('fs-checkbox--medium');
  });

  test('renders with small size when specified', () => {
    render(<Checkbox label="Test Checkbox" size={CheckboxSize.SMALL} />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toHaveClass('fs-checkbox--small');
  });

  test('renders with large size when specified', () => {
    render(<Checkbox label="Test Checkbox" size={CheckboxSize.LARGE} />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toHaveClass('fs-checkbox--large');
  });

  // Test disabled class
  test('has disabled class when disabled', () => {
    render(<Checkbox label="Test Checkbox" disabled />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toHaveClass('fs-checkbox--disabled');
    expect(checkboxElement).toBeDisabled();
  });

  // Test required attribute
  test('has required attribute when required', () => {
    render(<Checkbox label="Test Checkbox" required />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toBeRequired();
  });

  // Test additional className
  test('includes additional className when provided', () => {
    render(<Checkbox label="Test Checkbox" className="custom-class" />);
    const containerElement = screen.getByText(/test checkbox/i).parentElement;
    expect(containerElement).toHaveClass('custom-class');
  });

  // Test without label
  test('renders without label when not provided', () => {
    render(<Checkbox />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toBeInTheDocument();
    expect(screen.queryByRole('label')).not.toBeInTheDocument();
  });

  // Test with name and value
  test('renders with name and value when provided', () => {
    render(<Checkbox label="Test Checkbox" name="test-name" value="test-value" />);
    const checkboxElement = screen.getByRole('checkbox');
    expect(checkboxElement).toHaveAttribute('name', 'test-name');
    expect(checkboxElement).toHaveAttribute('value', 'test-value');
  });
});
