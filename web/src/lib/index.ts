// src/lib/index.ts
import { isEnvBrowser, RESOURCE_NAME } from './constants';

// Exportar todo
export * from './constants';
export * from './css';
export * from './hooks';
export * from './keys';

/**
 * Función fetchNui para comunicación React → Lua
 */
export async function fetchNui<T = any>(
  event: string,
  data?: unknown,
  mockData?: T
): Promise<T> {
  // En desarrollo, retornar mock data
  if (isEnvBrowser()) {
    if (mockData) return mockData;
    return { success: true, data: null } as T;
  }

  const resourceName = RESOURCE_NAME();

  try {
    const resp = await fetch(`https://${resourceName}/${event}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!resp.ok) {
      throw new Error(`HTTP error! status: ${resp.status}`);
    }

    return await resp.json();
  } catch (error) {
    console.error(`fetchNui error (${event}):`, error);
    throw error;
  }
}
