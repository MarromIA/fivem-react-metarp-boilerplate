// src/utils/validator.ts
import { z } from 'zod';

/**
 * Esquema de validación para PlayerStats
 */
export const PlayerStatsSchema = z.object({
  health: z.number().min(0).max(100),
  armor: z.number().min(0).max(100),
  money: z.number().min(0),
});

/**
 * Esquema de validación para InventoryItem
 */
export const InventoryItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  quantity: z.number().min(0),
  image: z.string().optional(),
});

/**
 * Valida datos con un schema de Zod
 */
export const validateData = <T>(
  schema: z.ZodSchema<T>,
  data: unknown
): T | null => {
  const result = schema.safeParse(data);
  if (!result.success) {
    console.error('Validation error:', result.error);
    return null;
  }
  return result.data;
};
