import { create } from 'zustand'

export const useStore = create((set) => ({
  // Theme
  theme: 'dark',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
  
  // Sound
  soundEnabled: true,
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  
  // Games
  lightingScore: 0,
  firecrackerBalance: 1000,
  firecrackerCredits: 0,
  ownedFirecrackers: {},
  
  setLightingScore: (score) => set({ lightingScore: score }),
  updateBalance: (amount) => set((state) => ({ firecrackerBalance: state.firecrackerBalance + amount })),
  updateCredits: (amount) => set((state) => ({ firecrackerCredits: state.firecrackerCredits + amount })),
  buyFirecracker: (name, price) => set((state) => {
    if (state.firecrackerBalance >= price) {
      return {
        firecrackerBalance: state.firecrackerBalance - price,
        ownedFirecrackers: {
          ...state.ownedFirecrackers,
          [name]: (state.ownedFirecrackers[name] || 0) + 1
        }
      }
    }
    return state
  }),
  useFirecracker: (name) => set((state) => {
    if (state.ownedFirecrackers[name] > 0) {
      return {
        ownedFirecrackers: {
          ...state.ownedFirecrackers,
          [name]: state.ownedFirecrackers[name] - 1
        }
      }
    }
    return state
  }),
  
  // Wishes
  currentWish: null,
  setCurrentWish: (wish) => set({ currentWish: wish }),
}))
