import { create } from "zustand";

interface PropsStore {
    openModal: boolean;
    setOpenModal: (openModal: boolean) => void;
}

export const usePropsStore = create<PropsStore>((set) => ({
    openModal: false,
    setOpenModal: (openModal: boolean) => set({ openModal }),
}))