import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {Button} from './Button';
import {ButtonVariant} from "@/components/atoms/Button/ButtonVariant.tsx";
import {ButtonType} from "@/components/atoms/Button/ButtonType.tsx";

describe('Button', () => {
  // Test rendering
  test('renders the button with text', () => {
    render(<Button title="Click me" />);
    const buttonElement = screen.getByText(/click me/i);
    expect(buttonElement).toBeInTheDocument();
  });

  // Test click handler
  test('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick} title="Click me" />);
    const buttonElement = screen.getByText(/click me/i);

    fireEvent.click(buttonElement);
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  // Test disabled state
  test('does not call onClick when disabled', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick} disabled title="Click me" />);
    const buttonElement = screen.getByText(/click me/i);

    fireEvent.click(buttonElement);
    expect(handleClick).not.toHaveBeenCalled();
  });

  // Test variants
  test('renders with primary variant by default', () => {
    render(<Button title="Primary Button" />);
    const buttonElement = screen.getByText(/primary button/i);
    expect(buttonElement).toHaveClass('fs-button--primary');
  });

  test('renders with secondary variant when specified', () => {
    render(<Button variant={ButtonVariant.SECONDARY} title="Secondary Button" />);
    const buttonElement = screen.getByText(/secondary button/i);
    expect(buttonElement).toHaveClass('fs-button--secondary');
  });

  test('renders with destructive variant when specified', () => {
    render(<Button variant={ButtonVariant.DESTRUCTIVE} title="Destructive Button" />);
    const buttonElement = screen.getByText(/destructive button/i);
    expect(buttonElement).toHaveClass('fs-button--destructive');
  });


  // Test disabled class
  test('has disabled class when disabled', () => {
    render(<Button disabled title="Disabled Button" />);
    const buttonElement = screen.getByText(/disabled button/i);
    expect(buttonElement).toHaveClass('fs-button--disabled');
    expect(buttonElement).toBeDisabled();
  });

  // Test additional className
  test('includes additional className when provided', () => {
    render(<Button className="custom-class" title="Custom Button" />);
    const buttonElement = screen.getByText(/custom button/i);
    expect(buttonElement).toHaveClass('custom-class');
  });

  // Test button type
  test('has type="button" by default', () => {
    render(<Button title="Default Button" />);
    const buttonElement = screen.getByText(/default button/i);
    expect(buttonElement).toHaveAttribute('type', 'button');
  });

  test('has specified type when provided', () => {
    render(<Button type={ButtonType.SUBMIT} title="Submit Button" />);
    const buttonElement = screen.getByText(/submit button/i);
    expect(buttonElement).toHaveAttribute('type', 'submit');
  });

  // Test loading state
  test('has loading class when loading', () => {
    render(<Button loading title="Loading Button" />);
    const buttonElement = screen.getByText(/loading button/i);
    expect(buttonElement).toHaveClass('fs-button--loading');
  });

  test('displays loading indicator when loading', () => {
    render(<Button loading title="Loading Button" />);
    const loadingIndicator = document.querySelector('.fs-button__loading-indicator');
    expect(loadingIndicator).toBeInTheDocument();
  });

  test('does not call onClick when loading', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick} loading title="Loading Button" />);
    const buttonElement = screen.getByText(/loading button/i);

    fireEvent.click(buttonElement);
    expect(handleClick).not.toHaveBeenCalled();
  });
});
