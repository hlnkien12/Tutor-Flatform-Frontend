import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Theme = 'light' | 'dark'

interface ThemeState {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
}

export const useTheme = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'light',
      setTheme: (theme) => {
        set({ theme })
        updateDocumentClass(theme)
      },
      toggleTheme: () => {
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light'
          updateDocumentClass(newTheme)
          return { theme: newTheme }
        })
      },
    }),
    {
      name: 'tutor-platform-theme',
      onRehydrateStorage: () => (state) => {
        const theme = state?.theme || 'light'
        updateDocumentClass(theme)
      },
    }
  )
)

function updateDocumentClass(theme: Theme) {
  if (typeof document !== 'undefined') {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }
}
