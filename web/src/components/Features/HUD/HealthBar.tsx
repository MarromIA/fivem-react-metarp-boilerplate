// src/components/Features/HUD/HealthBar.tsx
import React from 'react';
import styles from './HealthBar.module.scss';

interface HealthBarProps {
  label: string;
  value: number;
  max: number;
  color: string;
}

export const HealthBar: React.FC<HealthBarProps> = ({ 
  label, 
  value, 
  max, 
  color 
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={styles.healthBar}>
      <div className={styles.label}>{label}</div>
      <div className={styles.barContainer}>
        <div 
          className={styles.bar} 
          style={{ 
            width: `${percentage}%`,
            backgroundColor: color 
          }}
        />
        <span className={styles.value}>{value}</span>
      </div>
    </div>
  );
};
