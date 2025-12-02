// src/components/App.tsx
import { useEffect } from 'react';
import { useKeyDown } from '@/lib/keys';
import { useUIStore } from '@/store';
import { debugData, fetchNui } from '@/lib';
import { HUD } from './Features/HUD';
import { Menu } from './Features/Menu';
import { Inventory } from './Features/Inventory';
import { Header } from './Layout';
import styles from './App.module.scss';

function App() {
  const { menuOpen, toggleMenu, inventoryOpen, toggleInventory, setFocus } = useUIStore();

  // Simular datos SOLO en desarrollo (browser)
  useEffect(() => {
    if (import.meta.env.DEV) {
      // Datos iniciales
      debugData([
        {
          action: 'playerStats:update',
          data: { health: 85, armor: 50, money: 5000 }
        }
      ], 1000);

      // Actualizar cada 5 segundos (simulación)
      const interval = setInterval(() => {
        debugData([
          {
            action: 'playerStats:update',
            data: {
              health: Math.floor(Math.random() * 100),
              armor: Math.floor(Math.random() * 100),
              money: Math.floor(Math.random() * 10000)
            }
          }
        ]);
      }, 5000);

      return () => clearInterval(interval);
    }
  }, []);

  // ESC para cerrar menús
  useKeyDown('Escape', () => {
    if (menuOpen) {
      toggleMenu();
      setFocus(false);
      
      // Notificar a Lua que se cerró
      fetchNui('closeNui', {});
    }
    if (inventoryOpen) {
      toggleInventory();
      setFocus(false);
    }
  });

  return (
    <div className={styles.app}>
      <Header />
      
      <div className={styles.welcome}>
        <h1>FiveM NUI Boilerplate</h1>
        <p>Presiona <kbd>F1</kbd> en el juego para abrir el menú</p>
        <p>Presiona <kbd>I</kbd> para abrir el inventario</p>
        <p>Mira el HUD en la esquina inferior derecha →</p>
      </div>

      {/* Features */}
      <HUD />
      <Menu />
      <Inventory />
    </div>
  );
}

export default App;
