import React from 'react';
interface MarkdownViewProps {
    markdown: string;
}
/**
 * A simple component for displaying Markdown without external dependencies.
 * Supports:
 * - Headers (#)
 * - Bold text (** or __)
 * - Italic text (* or _)
 * - Lists (* or -)
 * - Line breaks
 */
export declare const MarkdownView: React.FC<MarkdownViewProps>;
export {};
