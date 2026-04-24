// src/store/useAuthStore.ts
import { create } from 'zustand';

// 1. Definisikan bentuk data User
export interface User {
  id: number;
  name: string;
  email?: string;
}

// 2. Definisikan struktur State dan Action di Zustand
interface AuthState {
  user: User | null;
  token: string | null;
  login: (userData: User, tokenData: string) => void;
  logout: () => void;
}

// 3. Buat Store dengan tipe AuthState
export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  login: (userData, tokenData) => set({ user: userData, token: tokenData }),
  logout: () => set({ user: null, token: null }),
}));