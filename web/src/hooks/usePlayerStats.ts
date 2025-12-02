// src/hooks/usePlayerStats.ts
import { useNuiEvent } from '@/lib';
import { usePlayerStore } from '@/store';
import type { PlayerStats } from '@/types';

/**
 * Hook que escucha actualizaciones de stats del jugador desde Lua
 */
export const usePlayerStats = () => {
  const { setHealth, setArmor, setMoney } = usePlayerStore();

  useNuiEvent<PlayerStats>('playerStats:update', (data) => {
    if (typeof data.health === 'number') setHealth(data.health);
    if (typeof data.armor === 'number') setArmor(data.armor);
    if (typeof data.money === 'number') setMoney(data.money);
  });
};
