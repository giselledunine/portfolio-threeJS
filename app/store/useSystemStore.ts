import { create } from "zustand";

interface SystemState {
    section: number;
    setSection: (section: number) => void;
}

export const useSystemStore = create<SystemState>((set) => ({
    section: 0,
    setSection: (section: number) => set({ section }),
}));
