import { create } from 'zustand';
export const useAnalyzerStore = create((set) => ({ state: {}, setState: (s: any) => set({ state: s }) }));