import { create } from 'zustand'

interface ThemeState {
  isDark: boolean
  setIsDark: (isDark: boolean) => void
}

export const useThemeStore = create<ThemeState>()((set) => ({
  isDark: true,
  setIsDark: (isDark) => set(() => ({ isDark })),
}))