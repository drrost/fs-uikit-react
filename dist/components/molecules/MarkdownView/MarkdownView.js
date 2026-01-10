import { jsx as _jsx } from "react/jsx-runtime";
import styles from './MarkdownView.module.css';
/**
 * A simple component for displaying Markdown without external dependencies.
 * Supports:
 * - Headers (#)
 * - Bold text (** or __)
 * - Italic text (* or _)
 * - Lists (* or -)
 * - Line breaks
 */
export const MarkdownView = ({ markdown }) => {
    const parseMarkdown = (text) => {
        if (!text)
            return '';
        let html = text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
        // Headers
        html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
        html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
        html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
        // Bold text
        html = html.replace(/\*\*(.*)\*\*/gim, '<b>$1</b>');
        html = html.replace(/__(.*)__/gim, '<b>$1</b>');
        // Italic text
        html = html.replace(/\*(.*)\*/gim, '<i>$1</i>');
        html = html.replace(/_(.*)_/gim, '<i>$1</i>');
        // Lists (simplified)
        html = html.replace(/^\* (.*$)/gim, '<ul><li>$1</li></ul>');
        html = html.replace(/^- (.*$)/gim, '<ul><li>$1</li></ul>');
        // Combine adjacent <ul>
        html = html.replace(/<\/ul>\s*<ul>/gim, '');
        // Line breaks
        html = html.replace(/\n/gim, '<br />');
        return html;
    };
    return (_jsx("div", { className: styles.markdownView, dangerouslySetInnerHTML: { __html: parseMarkdown(markdown) } }));
};
