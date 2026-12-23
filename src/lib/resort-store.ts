import { create } from "zustand";
import { persist } from "zustand/middleware";
export const useResortStore = create<{ selected: string[]; drawerOpen: boolean; toggle: (id: string) => void; setDrawer: (o: boolean) => void }>()(
  persist((set) => ({ selected: [], drawerOpen: false,
    toggle: (id) => set((s) => ({ selected: s.selected.includes(id) ? s.selected.filter((x) => x !== id) : [...s.selected, id] })),
    setDrawer: (drawerOpen) => set({ drawerOpen }) }), { name: "seashore_activities", skipHydration: true, partialize: (s) => ({ selected: s.selected }) }));
