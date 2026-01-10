import React from 'react';
import {fireEvent, render, screen} from '@testing-library/react';
import {StickyPanel} from './StickyPanel';

describe('StickyPanel', () => {
  test('renders the StickyPanel with primary and secondary buttons', () => {
    const handlePrimaryClick = jest.fn();
    const handleSecondaryClick = jest.fn();
    
    render(
      <StickyPanel
        primaryButtonText="Save"
        onPrimaryButtonClick={handlePrimaryClick}
        secondaryButtonText="Cancel"
        onSecondaryButtonClick={handleSecondaryClick}
      />
    );
    
    const primaryButton = screen.getByText('Save');
    const secondaryButton = screen.getByText('Cancel');
    
    expect(primaryButton).toBeInTheDocument();
    expect(secondaryButton).toBeInTheDocument();
    
    fireEvent.click(primaryButton);
    expect(handlePrimaryClick).toHaveBeenCalledTimes(1);
    
    fireEvent.click(secondaryButton);
    expect(handleSecondaryClick).toHaveBeenCalledTimes(1);
  });
  
  test('renders the StickyPanel with a destructive button', () => {
    const handleDestructiveClick = jest.fn();
    
    render(
      <StickyPanel
        destructiveButtonText="Delete"
        onDestructiveButtonClick={handleDestructiveClick}
      />
    );
    
    const destructiveButton = screen.getByText('Delete');
    
    expect(destructiveButton).toBeInTheDocument();
    
    fireEvent.click(destructiveButton);
    expect(handleDestructiveClick).toHaveBeenCalledTimes(1);
  });
  
  test('renders the StickyPanel with disabled primary button', () => {
    const handlePrimaryClick = jest.fn();
    
    render(
      <StickyPanel
        primaryButtonText="Save"
        onPrimaryButtonClick={handlePrimaryClick}
        primaryButtonDisabled={true}
      />
    );
    
    const primaryButton = screen.getByText('Save');
    
    expect(primaryButton).toBeDisabled();
    
    fireEvent.click(primaryButton);
    expect(handlePrimaryClick).not.toHaveBeenCalled();
  });
  
  test('renders the StickyPanel with loading primary button', () => {
    render(
      <StickyPanel
        primaryButtonText="Save"
        onPrimaryButtonClick={() => {}}
        primaryButtonLoading={true}
      />
    );
    
    const primaryButton = screen.getByText('Save');
    const loadingIndicator = primaryButton.parentElement?.querySelector('.fs-button__loading-indicator');
    
    expect(loadingIndicator).toBeInTheDocument();
  });
  
  test('renders the StickyPanel with custom content', () => {
    render(
      <StickyPanel
        primaryButtonText="Save"
        onPrimaryButtonClick={() => {}}
      >
        <div data-testid="custom-content">Custom Content</div>
      </StickyPanel>
    );
    
    const customContent = screen.getByTestId('custom-content');
    
    expect(customContent).toBeInTheDocument();
    expect(customContent).toHaveTextContent('Custom Content');
  });
});
