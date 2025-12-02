// src/lib/keys.ts
import { useEvent } from './hooks';

const ALL = ['all', '*', ''];

/**
 * Opciones de modificadores de teclado
 */
export interface KeyOptions {
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
}

/**
 * Escuchar eventos de teclado con modificadores
 */
export function useKeyEvent(
  action: 'keydown' | 'keyup',
  key: string | string[],
  handler: (data: KeyboardEvent) => void,
  options: KeyOptions = {}
) {
  key = typeof key === 'string' 
    ? key.toUpperCase() 
    : key.map((k) => k.toUpperCase());

  useEvent(action, (e: KeyboardEvent) => {
    const hasModifierOptions = Object.values(options).some(
      (value) => value !== undefined
    );

    const modifiersMatch = hasModifierOptions
      ? Object.entries(options).every(([modifier, required]) =>
          required ? e[modifier as keyof typeof e] : true
        )
      : true;

    if (!modifiersMatch) return;

    const eventKey = e.key.toUpperCase();

    if (
      eventKey === key ||
      ALL.includes(typeof key === 'string' ? key : key[0]) ||
      (Array.isArray(key) && key.includes(eventKey))
    ) {
      handler(e);
    }
  });
}

/**
 * Escuchar keyup
 */
export const useKeyUp = (
  key: Parameters<typeof useKeyEvent>[1],
  handler: Parameters<typeof useKeyEvent>[2],
  options?: Parameters<typeof useKeyEvent>[3]
) => useKeyEvent('keyup', key, handler, options);

/**
 * Escuchar keydown
 */
export const useKeyDown = (
  key: Parameters<typeof useKeyEvent>[1],
  handler: Parameters<typeof useKeyEvent>[2],
  options?: Parameters<typeof useKeyEvent>[3]
) => useKeyEvent('keydown', key, handler, options);
