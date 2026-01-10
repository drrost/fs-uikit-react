import { render, screen } from '@testing-library/react';
import { StatusTag, StatusTagType } from './StatusTag';
import { describe, expect, test } from 'vitest';
import '@testing-library/jest-dom';

describe('StatusTag', () => {
  // Test rendering
  test('renders the status tag with text', () => {
    render(<StatusTag text="Test Status" />);
    const statusText = screen.getByText(/test status/i);
    expect(statusText).toBeInTheDocument();
  });

  // Test default type
  test('renders with GRAY type by default', () => {
    render(<StatusTag text="Test Status" />);
    const statusTag = screen.getByText(/test status/i).closest('div');
    expect(statusTag).toHaveClass('gray');
  });

  // Test different types
  test('renders with GREEN type when specified', () => {
    render(<StatusTag text="Test Status" type={StatusTagType.GREEN} />);
    const statusTag = screen.getByText(/test status/i).closest('div');
    expect(statusTag).toHaveClass('green');
  });

  test('renders with BLACK type when specified', () => {
    render(<StatusTag text="Test Status" type={StatusTagType.BLACK} />);
    const statusTag = screen.getByText(/test status/i).closest('div');
    expect(statusTag).toHaveClass('black');
  });

  test('renders with ORANGE type when specified', () => {
    render(<StatusTag text="Test Status" type={StatusTagType.ORANGE} />);
    const statusTag = screen.getByText(/test status/i).closest('div');
    expect(statusTag).toHaveClass('orange');
  });

  test('renders with BLUE type when specified', () => {
    render(<StatusTag text="Test Status" type={StatusTagType.BLUE} />);
    const statusTag = screen.getByText(/test status/i).closest('div');
    expect(statusTag).toHaveClass('blue');
  });

  test('renders with RED type when specified', () => {
    render(<StatusTag text="Test Status" type={StatusTagType.RED} />);
    const statusTag = screen.getByText(/test status/i).closest('div');
    expect(statusTag).toHaveClass('red');
  });

  // Test text color based on type
  test('renders with white text for non-GRAY types', () => {
    render(<StatusTag text="Test Status" type={StatusTagType.GREEN} />);
    const labelElement = screen.getByText(/test status/i);
    expect(labelElement).toHaveClass('whiteText');
  });

  test('renders with label-color text for GRAY type', () => {
    render(<StatusTag text="Test Status" type={StatusTagType.GRAY} />);
    const labelElement = screen.getByText(/test status/i);
    expect(labelElement).toHaveClass('grayText');
  });

  // Test additional className
  test('includes additional className when provided', () => {
    render(<StatusTag text="Test Status" className="custom-class" />);
    const statusTag = screen.getByText(/test status/i).closest('div');
    expect(statusTag).toHaveClass('custom-class');
  });

  // Test combined props
  test('renders with combined props', () => {
    render(<StatusTag text="Test Status" type={StatusTagType.BLUE} className="custom-class" />);
    const statusTag = screen.getByText(/test status/i).closest('div');
    expect(statusTag).toHaveClass('blue');
    expect(statusTag).toHaveClass('custom-class');
    
    const labelElement = screen.getByText(/test status/i);
    expect(labelElement).toHaveClass('whiteText');
  });
});
