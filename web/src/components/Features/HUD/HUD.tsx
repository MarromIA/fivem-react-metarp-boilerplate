// src/components/Features/HUD/HUD.tsx
import React from 'react';
import { usePlayerStore } from '@/store';
import { usePlayerStats } from '@/hooks/usePlayerStats';
import { HealthBar } from './HealthBar'; // ← Debe encontrarlo ahora
import styles from './HUD.module.scss';

export const HUD: React.FC = () => {
  usePlayerStats();

  const { health, armor, money } = usePlayerStore();

  return (
    <div className={styles.hud}>
      <HealthBar label="Health" value={health} max={100} color="#e74c3c" />
      <HealthBar label="Armor" value={armor} max={100} color="#3498db" />
      <div className={styles.money}>
        <span>💰</span>
        <span>${money.toLocaleString()}</span>
      </div>
    </div>
  );
};
