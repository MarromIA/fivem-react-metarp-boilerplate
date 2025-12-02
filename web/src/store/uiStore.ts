// src/store/uiStore.ts
import { create } from 'zustand';

interface UIState {
  // Estado
  menuOpen: boolean;
  inventoryOpen: boolean;
  focus: boolean;
  
  // Acciones
  toggleMenu: () => void;
  toggleInventory: () => void;
  setFocus: (focus: boolean) => void;
  closeAll: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  menuOpen: false,
  inventoryOpen: false,
  focus: false,
  
  toggleMenu: () => set((state) => ({ menuOpen: !state.menuOpen })),
  toggleInventory: () => set((state) => ({ inventoryOpen: !state.inventoryOpen })),
  setFocus: (focus) => set({ focus }),
  closeAll: () => set({ menuOpen: false, inventoryOpen: false, focus: false }),
}));
