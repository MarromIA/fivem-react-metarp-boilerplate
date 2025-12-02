// src/types/index.ts

/**
 * Tipos del jugador
 */
export interface PlayerStats {
  health: number;
  armor: number;
  money: number;
}

/**
 * Item del inventario
 */
export interface InventoryItem {
  id: string;
  name: string;
  quantity: number;
  image?: string;
}

/**
 * Respuesta NUI genérica
 */
export interface NuiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Evento para debugging
 */
export interface DebugEvent<T = any> {
  action: string;
  data: T;
}
