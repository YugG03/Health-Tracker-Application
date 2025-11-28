// src/store/useStore.ts
import { create } from "zustand";
import { persist, PersistStorage } from "zustand/middleware";
import { User } from "../types";

interface State {
  user: User | null;
  setUser: (u: User | null) => void;
  dark: boolean;
  toggleDark: () => void;
}

// optional: custom storage wrapper for TS safety
const storage: PersistStorage<State> = {
  getItem: (name) => {
    const raw = localStorage.getItem(name);
    return raw ? JSON.parse(raw) : null;
  },
  setItem: (name, value) => {
    localStorage.setItem(name, JSON.stringify(value));
  },
  removeItem: (name) => {
    localStorage.removeItem(name);
  },
};

export const useStore = create<State>()(
  persist(
    (set) => ({
      user: null,
      setUser: (u) => set({ user: u }),

      dark: localStorage.getItem("dark") === "true",

      toggleDark: () =>
        set((s) => {
          const next = !s.dark;
          localStorage.setItem("dark", String(next));
          return { dark: next };
        }),
    }),
    {
      name: "habit-store",
      storage,
    }
  )
);
