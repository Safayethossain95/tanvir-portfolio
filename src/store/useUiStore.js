import { create } from 'zustand'

export const useUiStore = create((set) => ({
  activeFaq: 0,
  selectedPlan: 'Standard',
  setActiveFaq: (index) => set({ activeFaq: index }),
  setSelectedPlan: (plan) => set({ selectedPlan: plan }),
}))
