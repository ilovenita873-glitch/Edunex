import { create } from 'zustand'
import type { UserWithStatus, UserStatus } from '../types/user'

const STATUSES: UserStatus[] = ['Active', 'Inactive', 'Offline']

interface UsersStore {
  users: UserWithStatus[]
  loading: boolean
  error: string | null
  search: string
  statusFilter: UserStatus | 'All'
  currentPage: number
  limit: number
  total: number
  setSearch: (search: string) => void
  setStatusFilter: (status: UserStatus | 'All') => void
  setPage: (page: number) => void
  fetchUsers: () => Promise<void>
}

export const useUsersStore = create<UsersStore>((set, get) => ({
  users: [],
  loading: false,
  error: null,
  search: '',
  statusFilter: 'All',
  currentPage: 1,
  limit: 8,
  total: 0,

  setSearch: (search) => {
    set({ search, currentPage: 1 })
    get().fetchUsers()
  },

  setStatusFilter: (status) => {
    set({ statusFilter: status, currentPage: 1 })
    get().fetchUsers()
  },

  setPage: (page) => {
    set({ currentPage: page })
    get().fetchUsers()
  },

  fetchUsers: async () => {
    const { search, currentPage, limit } = get()
    set({ loading: true, error: null })

    try {
      const skip = (currentPage - 1) * limit
      const url = search.trim()
        ? `https://dummyjson.com/users/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`

      const res = await fetch(url)
      const data = await res.json()

      const usersWithStatus: UserWithStatus[] = data.users.map(
        (u: UserWithStatus, i: number) => ({
          ...u,
          status: STATUSES[i % STATUSES.length],
        })
      )

      set({ users: usersWithStatus, total: data.total, loading: false })
    } catch {
      set({ error: 'Failed to fetch users', loading: false })
    }
  },
}))
