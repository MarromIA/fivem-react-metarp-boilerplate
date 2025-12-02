// src/components/Features/Inventory/Inventory.tsx
import React from 'react';
import { useUIStore } from '@/store';
import { InventoryItem } from './InventoryItem';
import styles from './Inventory.module.scss';

// Mock data para ejemplo
const mockItems = [
  { id: '1', name: 'Health Pack', quantity: 3, image: '🏥' },
  { id: '2', name: 'Water Bottle', quantity: 5, image: '💧' },
  { id: '3', name: 'Burger', quantity: 2, image: '🍔' },
];

export const Inventory: React.FC = () => {
  const { inventoryOpen, toggleInventory } = useUIStore();

  if (!inventoryOpen) return null;

  return (
    <div className={styles.overlay} onClick={toggleInventory}>
      <div className={styles.inventory} onClick={(e) => e.stopPropagation()}>
        <h2>Inventory</h2>
        <div className={styles.grid}>
          {mockItems.map((item) => (
            <InventoryItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
};
