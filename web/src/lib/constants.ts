// src/lib/constants.ts

/**
 * Detecta si estamos en browser (desarrollo) o CEF (FiveM)
 */
export const isEnvBrowser = (): boolean => {
  try {
    return typeof (window as any).GetParentResourceName === 'undefined';
  } catch {
    return true;
  }
};

/**
 * Obtiene el nombre del recurso FiveM
 */
export const RESOURCE_NAME = (): string => {
  if (isEnvBrowser()) return 'dev-resource';
  return (window as any).GetParentResourceName();
};

/**
 * Debug mode activo solo en desarrollo
 */
export const DEBUG = import.meta.env.DEV;

/**
 * No-operation function
 */
export const noop = (): void => {
  // Intentionally empty
};
