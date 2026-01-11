/**
 * Keyboard Shortcut Hooks
 *
 * This file contains custom hooks for keyboard shortcuts and key combinations.
 */
import { useEffect, useCallback } from 'react';
/**
 * Hook for handling keyboard shortcuts
 * @param key - The key to listen for (e.g., 'c', 'Enter', 'Escape')
 * @param callback - The function to call when the key combination is pressed
 * @param modifiers - Array of keyboard modifiers that must be pressed
 * @returns void
 */
export function useKeyboardShortcut(key, modifiers = [], callback) {
    const handleKeyDown = useCallback((event) => {
        // Check if the pressed key matches the target key using event.code for layout independence
        // For letter keys, event.code will be 'Key' + uppercase letter (e.g., 'KeyC' for 'c')
        if (key.length === 1 && (/[a-z]/i.exec(key))) {
            // For single letter keys, use event.code
            if (event.code !== `Key${key.toUpperCase()}`)
                return;
        }
        else {
            // For other keys, fallback to event.key
            if (event.key !== key)
                return;
        }
        // Check if required modifier keys are pressed
        if (modifiers.includes('meta') && !event.metaKey)
            return;
        if (modifiers.includes('ctrl') && !event.ctrlKey)
            return;
        if (modifiers.includes('metaOrCtrl') && !(event.metaKey || event.ctrlKey))
            return;
        if (modifiers.includes('alt') && !event.altKey)
            return;
        if (modifiers.includes('shift') && !event.shiftKey)
            return;
        // If we've made it here, the key combination matches
        callback();
    }, [key, callback, modifiers]);
    useEffect(() => {
        // Add event listener
        document.addEventListener('keydown', handleKeyDown);
        // Clean up
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]);
}
