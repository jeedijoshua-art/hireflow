import { create } from 'zustand';
export const useResumeStore = create((set) => ({ state: {}, setState: (s: any) => set({ state: s }) }));