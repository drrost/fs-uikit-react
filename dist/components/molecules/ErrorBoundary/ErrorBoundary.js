import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Component } from 'react';
import './ErrorBoundary.module.css';
import { Label } from "../../atoms/Label";
import { HeadingSize, LabelType } from "../../atoms/Label/Label";
import { Button } from "../../atoms/Button";
import { ButtonVariant } from "../../atoms/Button/Button";
/**
 * ErrorBoundary component for catching and handling runtime errors
 *
 * This component implements the error boundary pattern from React to catch
 * JavaScript errors anywhere in the child component tree and display a fallback UI.
 */
export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            error: null
        };
    }
    static getDerivedStateFromError(error) {
        // Update state so the next render will show the fallback UI
        return {
            hasError: true,
            error
        };
    }
    componentDidCatch(error, errorInfo) {
        // Log the error to the console
        console.error('Error caught by ErrorBoundary:', error, errorInfo);
        // Call the onError callback if provided
        if (this.props.onError) {
            this.props.onError(error, errorInfo);
        }
    }
    handleReset = () => {
        // Reset the error state
        this.setState({
            hasError: false,
            error: null
        });
    };
    render() {
        if (this.state.hasError) {
            // If a custom fallback is provided, use it
            if (this.props.fallback) {
                return this.props.fallback;
            }
            // Otherwise, use the default error UI
            return (_jsx("div", { className: "fs-error-boundary", children: _jsxs("div", { className: "fs-error-boundary-content", children: [_jsx(Label, { text: "\u0429\u043E\u0441\u044C \u043F\u0456\u0448\u043B\u043E \u043D\u0435 \u0442\u0430\u043A", type: LabelType.HEADING, headingSize: HeadingSize.L }), _jsx(Label, { text: "\u0412\u0438\u043D\u0438\u043A\u043B\u0430 \u043F\u043E\u043C\u0438\u043B\u043A\u0430 \u043F\u0440\u0438 \u0432\u0456\u0434\u043E\u0431\u0440\u0430\u0436\u0435\u043D\u043D\u0456 \u0446\u044C\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u043E\u043D\u0435\u043D\u0442\u0430.", className: "fs-error-boundary-message" }), _jsxs("div", { className: "fs-error-boundary-actions", children: [_jsx(Button, { title: 'Спробувати знову', onClick: this.handleReset }), _jsx(Button, { title: 'На головну', variant: ButtonVariant.SECONDARY, onClick: () => window.location.href = '/' })] }), _jsxs("div", { className: "fs-error-boundary-details", children: [_jsx(Label, { text: "\u0422\u0435\u0445\u043D\u0456\u0447\u043D\u0456 \u0434\u0435\u0442\u0430\u043B\u0456 \u043F\u043E\u043C\u0438\u043B\u043A\u0438:", bold: true }), _jsx("pre", { children: this.state.error?.toString() })] })] }) }));
        }
        return this.props.children;
    }
}
export default ErrorBoundary;
