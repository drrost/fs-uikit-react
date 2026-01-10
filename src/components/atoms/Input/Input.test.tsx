import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {Input, InputType} from './Input';

describe('Input', () => {
  // Test rendering
  test('renders the input element', () => {
    render(<Input placeholder="Test Input" />);
    const inputElement = screen.getByPlaceholderText(/test input/i);
    expect(inputElement).toBeInTheDocument();
  });

  // Test default props
  test('renders with default type (text)', () => {
    render(<Input placeholder="Test Input" />);
    const inputElement = screen.getByPlaceholderText(/test input/i);
    expect(inputElement).toHaveAttribute('type', 'text');
  });

  // Test input types
  test('renders with password type', () => {
    render(<Input placeholder="Password" type={InputType.PASSWORD} />);
    const inputElement = screen.getByPlaceholderText(/password/i);
    expect(inputElement).toHaveAttribute('type', 'password');
  });

  test('renders with email type', () => {
    render(<Input placeholder="Email" type={InputType.EMAIL} />);
    const inputElement = screen.getByPlaceholderText(/email/i);
    expect(inputElement).toHaveAttribute('type', 'email');
  });

  test('renders with number type', () => {
    render(<Input placeholder="Number" type={InputType.NUMBER} />);
    const inputElement = screen.getByPlaceholderText(/number/i);
    expect(inputElement).toHaveAttribute('type', 'number');
  });

  test('renders with tel type', () => {
    render(<Input placeholder="Tel" type={InputType.TEL} />);
    const inputElement = screen.getByPlaceholderText(/tel/i);
    expect(inputElement).toHaveAttribute('type', 'tel');
  });

  test('renders with url type', () => {
    render(<Input placeholder="URL" type={InputType.URL} />);
    const inputElement = screen.getByPlaceholderText(/url/i);
    expect(inputElement).toHaveAttribute('type', 'url');
  });

  test('renders with search type', () => {
    render(<Input placeholder="Search" type={InputType.SEARCH} />);
    const inputElement = screen.getByPlaceholderText(/search/i);
    expect(inputElement).toHaveAttribute('type', 'search');
  });

  test('renders with time type', () => {
    render(<Input placeholder="Time" type={InputType.TIME} />);
    const inputElement = screen.getByPlaceholderText(/time/i);
    expect(inputElement).toHaveAttribute('type', 'time');
  });

  // Test size class
  test('renders with medium size class', () => {
    render(<Input placeholder="Test Input" />);
    const inputElement = screen.getByPlaceholderText(/test input/i);
    expect(inputElement).toHaveClass('fs-input--medium');
  });

  // Test disabled state
  test('renders with disabled attribute when disabled is true', () => {
    render(<Input placeholder="Disabled Input" disabled />);
    const inputElement = screen.getByPlaceholderText(/disabled input/i);
    expect(inputElement).toBeDisabled();
    expect(inputElement).toHaveClass('fs-input--disabled');
  });

  // Test required state
  test('renders with required attribute when required is true', () => {
    render(<Input placeholder="Required Input" required />);
    const inputElement = screen.getByPlaceholderText(/required input/i);
    expect(inputElement).toBeRequired();
  });

  // Test error state
  test('renders with error class when error is true', () => {
    render(<Input placeholder="Error Input" error />);
    const inputElement = screen.getByPlaceholderText(/error input/i);
    expect(inputElement).toHaveClass('fs-input--error');
  });

  test('renders error message when error and errorMessage are provided', () => {
    render(<Input placeholder="Error Input" error errorMessage="This is an error message" />);
    const errorMessage = screen.getByText(/this is an error message/i);
    expect(errorMessage).toBeInTheDocument();
  });


  // Test value
  test('renders with the provided value', () => {
    render(<Input value="Test Value" />);
    const inputElement = screen.getByDisplayValue(/test value/i);
    expect(inputElement).toBeInTheDocument();
  });

  // Test onChange
  test('calls onChange when input value changes', () => {
    const handleChange = jest.fn();
    render(<Input placeholder="Test Input" onChange={handleChange} />);
    const inputElement = screen.getByPlaceholderText(/test input/i);

    fireEvent.change(inputElement, { target: { value: 'New Value' } });
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  // Test additional className
  test('includes additional className when provided', () => {
    render(<Input placeholder="Test Input" className="custom-class" />);
    const inputElement = screen.getByPlaceholderText(/test input/i);
    expect(inputElement).toHaveClass('custom-class');
  });

  // Test combined props
  test('renders with combined props', () => {
    render(
      <Input 
        placeholder="Combined Input"
        type={InputType.EMAIL}
        disabled
        required
        error
        errorMessage="Error message"
        className="custom-class"
      />
    );

    const inputElement = screen.getByPlaceholderText(/combined input/i);
    const errorMessage = screen.getByText(/error message/i);

    expect(inputElement).toBeInTheDocument();
    expect(inputElement).toHaveAttribute('type', 'email');
    expect(inputElement).toBeDisabled();
    expect(inputElement).toBeRequired();
    expect(inputElement).toHaveClass('fs-input--error');
    expect(inputElement).toHaveClass('custom-class');
    expect(errorMessage).toBeInTheDocument();
  });

  // Test copy button
  test('renders copy button when showCopyButton is true and value is provided', () => {
    render(<Input value="Test Value" showCopyButton />);
    const copyButton = screen.getByTitle(/copy to clipboard/i);
    expect(copyButton).toBeInTheDocument();
    expect(copyButton).toHaveClass('fs-input-copy-button');
  });

  test('does not render copy button when showCopyButton is false', () => {
    render(<Input value="Test Value" showCopyButton={false} />);
    const copyButton = screen.queryByTitle(/copy to clipboard/i);
    expect(copyButton).not.toBeInTheDocument();
  });

  test('does not render copy button when value is empty', () => {
    render(<Input value="" showCopyButton />);
    const copyButton = screen.queryByTitle(/copy to clipboard/i);
    expect(copyButton).not.toBeInTheDocument();
  });

  test('copy button works with disabled input', () => {
    render(<Input value="Test Value" showCopyButton disabled />);
    const copyButton = screen.getByTitle(/copy to clipboard/i);
    expect(copyButton).toBeInTheDocument();
  });

  test('copy button works with error input', () => {
    render(<Input value="Test Value" showCopyButton error errorMessage="Error message" />);
    const copyButton = screen.getByTitle(/copy to clipboard/i);
    expect(copyButton).toBeInTheDocument();
  });

  // Note: Testing the actual clipboard functionality would require mocking the Clipboard API
  // which is beyond the scope of this test suite

  // Test password visibility toggle
  test('renders eye button for password type', () => {
    render(<Input placeholder="Password" type={InputType.PASSWORD} />);
    const eyeButton = screen.getByTitle(/show password/i);
    expect(eyeButton).toBeInTheDocument();
    expect(eyeButton).toHaveClass('fs-input-eye-button');
  });

  test('toggles password visibility when eye button is clicked', () => {
    render(<Input placeholder="Password" type={InputType.PASSWORD} />);
    const inputElement = screen.getByPlaceholderText(/password/i);
    const eyeButton = screen.getByTitle(/show password/i);

    expect(inputElement).toHaveAttribute('type', 'password');

    fireEvent.click(eyeButton);
    expect(inputElement).toHaveAttribute('type', 'text');

    fireEvent.click(eyeButton);
    expect(inputElement).toHaveAttribute('type', 'password');
  });

  // Test typeSettings and password generation
  test('does not render generate password button when typeSettings.showGeneratePasswordIcon is not set', () => {
    render(<Input placeholder="Password" type={InputType.PASSWORD} />);
    const generateButton = screen.queryByTitle(/generate password/i);
    expect(generateButton).not.toBeInTheDocument();
  });

  test('renders generate password button when typeSettings.showGeneratePasswordIcon is true', () => {
    render(
      <Input 
        placeholder="Password" 
        type={InputType.PASSWORD} 
        typeSettings={{ showGeneratePasswordIcon: true }} 
      />
    );
    const generateButton = screen.getByTitle(/generate password/i);
    expect(generateButton).toBeInTheDocument();
    expect(generateButton).toHaveClass('fs-input-generate-password-button');
  });

  test('calls onChange with generated password when generate button is clicked', () => {
    const handleChange = jest.fn();
    render(
      <Input 
        placeholder="Password" 
        type={InputType.PASSWORD} 
        typeSettings={{ showGeneratePasswordIcon: true }}
        onChange={handleChange}
      />
    );
    const generateButton = screen.getByTitle(/generate password/i);

    fireEvent.click(generateButton);
    expect(handleChange).toHaveBeenCalledTimes(1);
    // We can't test the exact value since it's random, but we can check that it was called with an event
    expect(handleChange).toHaveBeenCalledWith(expect.any(Object));
  });

  // Test left icon
  test('renders left icon when leftIcon prop is provided', () => {
    const TestIcon = () => <div data-testid="test-icon">Icon</div>;
    render(<Input placeholder="Input with Icon" leftIcon={<TestIcon />} />);

    const icon = screen.getByTestId('test-icon');
    expect(icon).toBeInTheDocument();

    const iconContainer = icon.closest('div');
    expect(iconContainer).toHaveClass('leftIcon');
  });
});
