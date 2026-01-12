import { useEffect } from 'react';

export interface KeyboardHandlers {
  onArrowDown?: () => void;
  onArrowUp?: () => void;
  onEnter?: () => void;
  onEscape?: () => void;
  onBackspace?: () => void;
  onTab?: () => void;
}

/**
 * Hook for handling keyboard events in the multi-select component
 */
export const useKeyboard = (
  handlers: KeyboardHandlers,
  enabled: boolean = true
) => {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          handlers.onArrowDown?.();
          break;
        case 'ArrowUp':
          event.preventDefault();
          handlers.onArrowUp?.();
          break;
        case 'Enter':
          event.preventDefault();
          handlers.onEnter?.();
          break;
        case 'Escape':
          event.preventDefault();
          handlers.onEscape?.();
          break;
        case 'Backspace':
          handlers.onBackspace?.();
          break;
        case 'Tab':
          handlers.onTab?.();
          break;
        default:
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [enabled, handlers]);
};
