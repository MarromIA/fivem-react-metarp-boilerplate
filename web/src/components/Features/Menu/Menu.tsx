// src/components/Features/Menu/Menu.tsx
import React, { useState } from 'react';
import { useUIStore } from '@/store';
import { Button } from '../../UI/Button';
import { Input } from '../../UI/Input';

import { fetchNui } from '@/lib'; // ← Ahora debe funcionar
import styles from './Menu.module.scss';

export const Menu: React.FC = () => {
  const { menuOpen, toggleMenu } = useUIStore();
  const [playerName, setPlayerName] = useState('');

  if (!menuOpen) return null;

  const handleAction = async (action: string) => {
    try {
      const response = await fetchNui('menu:action', { action });
      console.log('Response:', response);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className={styles.overlay} onClick={toggleMenu}>
      <div className={styles.menu} onClick={(e) => e.stopPropagation()}>
        <h2>Main Menu</h2>
        
        <div className={styles.content}>
          <Input
            value={playerName}
            onChange={setPlayerName}
            placeholder="Enter your name..."
          />

          <div className={styles.actions}>
            <Button onClick={() => handleAction('heal')}>
              Heal Player
            </Button>
            <Button 
              variant="secondary" 
              onClick={() => handleAction('armor')}
            >
              Add Armor
            </Button>
            <Button onClick={() => handleAction('money')}>
              Add $1000
            </Button>
          </div>

          <Button variant="secondary" onClick={toggleMenu}>
            Close Menu
          </Button>
        </div>
      </div>
    </div>
  );
};
