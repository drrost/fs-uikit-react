import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {FormItem} from './FormItem';
import {InputType} from '../../atoms/Input/Input';

describe('FormItem', () => {
  // Test rendering
  test('renders the form item with label and input', () => {
    render(<FormItem label="Test Label" placeholder="Test Input" />);
    const labelElement = screen.getByText(/test label/i);
    const inputElement = screen.getByPlaceholderText(/test input/i);

    expect(labelElement).toBeInTheDocument();
    expect(inputElement).toBeInTheDocument();
  });

  // Test required indicator
  test('renders with required indicator when required is true', () => {
    render(<FormItem label="Required Field" required={true} />);
    const requiredIndicator = screen.getByText('*');

    expect(requiredIndicator).toBeInTheDocument();
    expect(requiredIndicator).toHaveClass('fs-form-item-required');
  });

  // Test input properties
  test('renders with the provided input type', () => {
    render(<FormItem label="Email Field" type={InputType.EMAIL} placeholder="Enter email" />);
    const inputElement = screen.getByPlaceholderText(/enter email/i);

    expect(inputElement).toHaveAttribute('type', 'email');
  });

  test('renders with the provided value', () => {
    render(<FormItem label="Value Field" value="Test Value" />);
    const inputElement = screen.getByDisplayValue(/test value/i);

    expect(inputElement).toBeInTheDocument();
  });

  // Test disabled state
  test('renders with disabled state when disabled is true', () => {
    render(<FormItem label="Disabled Field" disabled={true} />);
    const formItem = screen.getByText(/disabled field/i).closest('.fs-form-item');
    const inputElement = formItem?.querySelector('input');

    expect(formItem).toHaveClass('fs-form-item--disabled');
    expect(inputElement).toBeDisabled();
  });

  // Test error state
  test('renders with error state when error is true', () => {
    render(
      <FormItem 
        label="Error Field" 
        error={true} 
        errorMessage="This is an error message" 
      />
    );
    const formItem = screen.getByText(/error field/i).closest('.fs-form-item');
    const errorMessage = screen.getByText(/this is an error message/i);

    expect(formItem).toHaveClass('fs-form-item--error');
    expect(errorMessage).toBeInTheDocument();
  });

  // Test onChange
  test('calls onChange when input value changes', () => {
    const handleChange = jest.fn();
    render(<FormItem label="Input Field" onChange={handleChange} />);
    const inputElement = screen.getByRole('textbox');

    fireEvent.change(inputElement, { target: { value: 'New Value' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  // Test additional className
  test('includes additional className when provided', () => {
    render(<FormItem label="Custom Class Field" className="custom-class" />);
    const formItem = screen.getByText(/custom class field/i).closest('.fs-form-item');

    expect(formItem).toHaveClass('custom-class');
  });

  // Test combined props
  test('renders with combined props', () => {
    render(
      <FormItem 
        label="Combined Field"
        value="Test Value"
        placeholder="Test Placeholder"
        type={InputType.EMAIL}
        disabled={true}
        required={true}
        error={true}
        errorMessage="Error message"
        className="custom-class"
      />
    );

    const formItem = screen.getByText(/combined field/i).closest('.fs-form-item');
    const labelContainer = screen.getByText(/combined field/i).closest('div');
    const requiredIndicator = screen.getByText('*');
    const inputElement = screen.getByDisplayValue(/test value/i);
    const errorMessage = screen.getByText(/error message/i);

    expect(formItem).toHaveClass('fs-form-item--disabled');
    expect(formItem).toHaveClass('fs-form-item--error');
    expect(formItem).toHaveClass('custom-class');
    expect(labelContainer?.querySelector('.fs-label--paragraph-12')).toBeInTheDocument();
    expect(requiredIndicator).toBeInTheDocument();
    expect(inputElement).toHaveAttribute('type', 'email');
    expect(inputElement).toBeDisabled();
    expect(inputElement).toBeRequired();
    expect(errorMessage).toBeInTheDocument();
  });
});
