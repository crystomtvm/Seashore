import { create } from 'zustand';
type S = { open: boolean; picks: string[]; setOpen: (open: boolean) => void; toggle: (p: string) => void };
export const useResortStore = create<S>()((set) => ({ open: false, picks: [], setOpen: (open) => set({ open }),
  toggle: (p) => set((s) => ({ picks: s.picks.includes(p) ? s.picks.filter((x) => x !== p) : [...s.picks, p] })) }));
