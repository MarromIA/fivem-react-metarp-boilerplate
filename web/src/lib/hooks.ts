// src/lib/hooks.ts
import { useEffect, useState } from 'react';
import { isEnvBrowser } from './constants';

/**
 * Tipos
 */
export interface DebugEvent<T = any> {
  action: string;
  data: T;
}

/**
 * Evento genérico del navegador
 */
export function useEvent<T extends Event>(
  eventName: string,
  callback: (event: T) => void
) {
  useEffect(() => {
    const handler = (event: Event) => callback(event as T);
    window.addEventListener(eventName, handler);
    return () => window.removeEventListener(eventName, handler);
  }, [eventName, callback]);
}

/**
 * Escuchar eventos NUI desde Lua
 */
export function useNuiEvent<T = any>(
  action: string,
  callback: (data: T) => void
) {
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data.action === action) {
        callback(event.data.data);
      }
    };

    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [action, callback]);
}

/**
 * Detectar click fuera de un elemento
 */
export function useOutsideClick<T extends HTMLElement = HTMLElement>(
  ref: React.RefObject<T>,
  callback: () => void
) {
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        callback();
      }
    };

    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [ref, callback]);
}

/**
 * Debounce value - CORREGIDO
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value); // ← useState, no useRef

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value); // ← Directamente, sin .current
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

/**
 * Enviar datos de debug en desarrollo
 */
export function debugData<T = any>(events: DebugEvent<T>[], timer = 1000) {
  if (!import.meta.env.DEV || !isEnvBrowser()) return;

  for (const { action, data } of events) {
    setTimeout(() => {
      window.postMessage({ action, data }, '*');
    }, timer);
  }
}
