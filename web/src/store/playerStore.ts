// src/store/playerStore.ts
import { create } from 'zustand';

interface PlayerState {
  // Estado
  health: number;
  armor: number;
  money: number;
  
  // Acciones
  setHealth: (health: number) => void;
  setArmor: (armor: number) => void;
  setMoney: (money: number) => void;
  addMoney: (amount: number) => void;
  reset: () => void;
}

const initialState = {
  health: 100,
  armor: 0,
  money: 0,
};

export const usePlayerStore = create<PlayerState>((set) => ({
  ...initialState,
  
  setHealth: (health) => set({ health }),
  setArmor: (armor) => set({ armor }),
  setMoney: (money) => set({ money }),
  addMoney: (amount) => set((state) => ({ money: state.money + amount })),
  reset: () => set(initialState),
}));
