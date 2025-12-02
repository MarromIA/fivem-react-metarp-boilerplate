// src/components/Features/Inventory/InventoryItem.tsx
import React from 'react';
import type { InventoryItem as ItemType } from '@/types'; // ← Agregar 'type'
import styles from './Inventory.module.scss';

interface InventoryItemProps {
  item: ItemType;
}

export const InventoryItem: React.FC<InventoryItemProps> = ({ item }) => {
  return (
    <div className={styles.item}>
      <div className={styles.image}>{item.image || '📦'}</div>
      <div className={styles.name}>{item.name}</div>
      <div className={styles.quantity}>x{item.quantity}</div>
    </div>
  );
};
