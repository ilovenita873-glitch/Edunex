import { create } from 'zustand'
import type { ProfileData, Stats, Teacher } from '../types'

interface AppState {
  // Sidebar
  sidebarOpen: boolean
  darkMode: boolean
  activePage: string

  // Profile
  profile: ProfileData
  isEditingProfile: boolean

  // Stats
  stats: Stats

  // Team
  teachers: Teacher[]

  // Actions
  setSidebarOpen: (open: boolean) => void
  toggleDarkMode: () => void
  setActivePage: (page: string) => void
  setProfile: (data: Partial<ProfileData>) => void
  setEditingProfile: (value: boolean) => void
}

const TEACHERS: Teacher[] = [
  { id: '1', name: 'Shahnoza Aminjonova', subject: "O'ZBEK TILI", initials: 'SA', color: 'bg-blue-400' },
  { id: '2', name: 'Ozoda Turdiyeva', subject: 'XITOY TILI', initials: 'OT', color: 'bg-green-400' },
  { id: '3', name: 'Nozima Faxriddinova', subject: 'POCHEMUCHKA', initials: 'NF', color: 'bg-cyan-400' },
  { id: '4', name: 'Muxlisa Sadullayeva', subject: 'INGLIZ TILI', initials: 'MS', color: 'bg-red-500' },
  { id: '5', name: 'Muxlisa Xolmominova', subject: 'MATEMATIKA', initials: 'MX', color: 'bg-green-600' },
  { id: '6', name: 'Abdulla Abdusattorov', subject: 'DASTURLASH', initials: 'AA', color: 'bg-indigo-500' },
]

export const useAppStore = create<AppState>()((set) => ({
  sidebarOpen: true,
  darkMode: false,
  activePage: 'Asosiy',

  profile: {
    name: 'Abdulaziz',
    role: "O'qituvchi",
    category: 'Dasturlash',
    experience: '3 yil',
    phone: '',
    birthDate: '',
    address: '',
    subject: 'Dasturlash',
  },
  isEditingProfile: false,

  stats: {
    activeStudents: 18,
    groups: 9,
    attendance: 82,
    averageGrade: 85,
  },

  teachers: TEACHERS,

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
  setActivePage: (page) => set({ activePage: page }),
  setProfile: (data) =>
    set((s) => ({ profile: { ...s.profile, ...data } })),
  setEditingProfile: (value) => set({ isEditingProfile: value }),
}))
