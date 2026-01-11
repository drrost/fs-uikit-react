/**
 * Keyboard Shortcut Hooks
 *
 * This file contains custom hooks for keyboard shortcuts and key combinations.
 */
/**
 * Type for keyboard modifiers
 */
export type KeyboardModifier = 'meta' | 'ctrl' | 'alt' | 'shift' | 'metaOrCtrl';
/**
 * Hook for handling keyboard shortcuts
 * @param key - The key to listen for (e.g., 'c', 'Enter', 'Escape')
 * @param callback - The function to call when the key combination is pressed
 * @param modifiers - Array of keyboard modifiers that must be pressed
 * @returns void
 */
export declare function useKeyboardShortcut(key: string, modifiers: KeyboardModifier[], callback: () => void): void;
