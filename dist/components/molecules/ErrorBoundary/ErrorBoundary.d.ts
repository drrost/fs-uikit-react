import { Component, ErrorInfo, ReactNode } from 'react';
import './ErrorBoundary.module.css';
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
export declare class ErrorBoundary extends Component<ErrorBoundaryProps, State> {
    constructor(props: ErrorBoundaryProps);
    static getDerivedStateFromError(error: Error): State;
    componentDidCatch(error: Error, errorInfo: ErrorInfo): void;
    handleReset: () => void;
    render(): ReactNode;
}
export default ErrorBoundary;
