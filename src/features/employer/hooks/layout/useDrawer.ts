import { create } from 'zustand'

export const useDrawer = create<DrawerStore>((set) => ({
  state: false,
  setState: (value) => set({ state: value }),
}))
