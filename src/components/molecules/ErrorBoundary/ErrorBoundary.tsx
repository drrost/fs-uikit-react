import React, {Component, ErrorInfo, ReactNode} from 'react';
import './ErrorBoundary.module.css';
import {Label} from "../../atoms/Label";
import {HeadingSize, LabelType} from "../../atoms/Label/Label";
import {Button} from "../../atoms/Button";
import {ButtonVariant} from "../../atoms/Button/Button";

export interface ErrorBoundaryProps {
  /**
   * The child components to render
   */
  children: ReactNode;
  /**
   * Optional fallback component to render when an error occurs
   * If not provided, the default error UI will be used
   */
  fallback?: ReactNode;
  /**
   * Optional callback for when an error is caught
   */
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * ErrorBoundary component for catching and handling runtime errors
 *
 * This component implements the error boundary pattern from React to catch
 * JavaScript errors anywhere in the child component tree and display a fallback UI.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Log the error to the console
    console.error('Error caught by ErrorBoundary:', error, errorInfo);

    // Call the onError callback if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  handleReset = (): void => {
    // Reset the error state
    this.setState({
      hasError: false,
      error: null
    });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // If a custom fallback is provided, use it
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Otherwise, use the default error UI
      return (
        <div className="fs-error-boundary">
          <div className="fs-error-boundary-content">
            <Label
              text="Щось пішло не так"
              type={LabelType.HEADING}
              headingSize={HeadingSize.L}
            />
            <Label
              text="Виникла помилка при відображенні цього компонента."
              className="fs-error-boundary-message"
            />
            <div className="fs-error-boundary-actions">
              <Button
                title={'Спробувати знову'}
                onClick={this.handleReset}
              />
              <Button
                title={'На головну'}
                variant={ButtonVariant.SECONDARY}
                onClick={() => window.location.href = '/'}
              />
            </div>
            <div className="fs-error-boundary-details">
              <Label
                text="Технічні деталі помилки:"
                bold
              />
              <pre>{this.state.error?.toString()}</pre>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
