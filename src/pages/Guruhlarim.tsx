import { useEffect, useState } from 'react'
import { Search, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Users, Filter } from 'lucide-react'
import { useUsersStore } from '../store/usersStore'
import type { UserStatus } from '../types/user'

const STATUS_OPTIONS: (UserStatus | 'All')[] = ['All', 'Active', 'Inactive', 'Offline']

export default function UsersPage() {
  const {
    users,
    loading,
    error,
    search,
    statusFilter,
    currentPage,
    limit,
    total,
    setSearch,
    setStatusFilter,
    setPage,
    fetchUsers,
  } = useUsersStore()

  const [inputValue, setInputValue] = useState(search)

  useEffect(() => {
    fetchUsers()
  }, [])

  const totalPages = Math.ceil(total / limit)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    setSearch(e.target.value)
  }

  const filteredUsers =
    statusFilter === 'All'
      ? users
      : users.filter((u) => u.status === statusFilter)

  const roleColors: Record<string, string> = {
    admin: 'text-violet-400',
    moderator: 'text-sky-400',
    user: 'text-gray-400',
  }

  return (
    <div className="min-h-screen bg-[#050811] p-6 text-gray-200">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="p-2 bg-violet-950/60 rounded-xl border border-violet-800/40">
            <Users className="w-5 h-5 text-violet-400" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-white">Foydalanuvchilar</h1>
            <p className="text-sm text-gray-400">Jami {total} ta foydalanuvchi</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-5">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={inputValue}
              onChange={handleSearch}
              placeholder="Ism yoki email bo'yicha qidirish..."
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-[#0d121f] border border-gray-800 rounded-xl text-gray-100 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition placeholder:text-gray-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-2 bg-[#0d121f] border border-gray-800 rounded-xl px-3 py-1.5">
            <Filter className="w-4 h-4 text-gray-400" />
            {STATUS_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                  statusFilter === s
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-gray-400 hover:bg-gray-800/60 hover:text-gray-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Table Card */}
        <div className="bg-[#0d121f] rounded-2xl border border-gray-800/80 shadow-xl overflow-hidden">
          {error && (
            <div className="p-6 text-center text-red-400 text-sm">{error}</div>
          )}

          {loading ? (
            <div className="p-12 flex items-center justify-center gap-3 text-gray-400">
              <div className="w-5 h-5 border-2 border-gray-700 border-t-violet-500 rounded-full animate-spin" />
              <span className="text-sm">Yuklanmoqda...</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-800/80 bg-[#090d16]">
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Ism
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Lavozim
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Yosh
                    </th>
                    <th className="text-left px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      Rol
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/50">
                  {filteredUsers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                        Hech qanday foydalanuvchi topilmadi
                      </td>
                    </tr>
                  ) : (
                    filteredUsers.map((user, idx) => (
                      <tr
                        key={user.id}
                        className="hover:bg-gray-800/30 transition-colors"
                      >
                        {/* Name + Avatar */}
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="relative shrink-0">
                              <img
                                src={user.image}
                                alt={user.firstName}
                                className="w-10 h-10 rounded-full object-cover border-2 border-gray-700"
                                onError={(e) => {
                                  const t = e.target as HTMLImageElement
                                  t.src = `https://ui-avatars.com/api/?name=${user.firstName}+${user.lastName}&background=2e1065&color=c084fc`
                                }}
                              />
                              <span
                                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#0d121f] ${
                                  user.status === 'Active'
                                    ? 'bg-emerald-500'
                                    : user.status === 'Offline'
                                    ? 'bg-red-500'
                                    : 'bg-amber-500'
                                }`}
                              />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-200">
                                {user.firstName} {user.lastName}
                              </p>
                              <p className="text-xs text-gray-400">{user.email}</p>
                            </div>
                          </div>
                        </td>

                        {/* Title */}
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-400">{user.company?.title}</p>
                        </td>

                        {/* Status (ilgari tushib qolgan joy to'g'rilandi) */}
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-300">{user.status}</span>
                        </td>

                        {/* Age */}
                        <td className="px-6 py-4">
                          <span className="text-sm text-gray-300">{user.age}</span>
                        </td>

                        {/* Role */}
                        <td className="px-6 py-4">
                          <span
                            className={`text-sm font-medium capitalize ${
                              roleColors[user.role] ?? 'text-gray-400'
                            }`}
                          >
                            {user.role
                              ? user.role.charAt(0).toUpperCase() + user.role.slice(1)
                              : 'User'}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Pagination */}
          {!loading && total > 0 && (
            <div className="px-6 py-4 border-t border-gray-800/80 flex items-center justify-between bg-[#090d16]">
              <p className="text-xs text-gray-400">
                {(currentPage - 1) * limit + 1}–{Math.min(currentPage * limit, total)} / {total} ta
              </p>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setPage(1)}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <ChevronsLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPage(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const start = Math.max(1, Math.min(currentPage - 2, totalPages - 4))
                  const page = start + i
                  return (
                    <button
                      key={page}
                      onClick={() => setPage(page)}
                      className={`w-8 h-8 rounded-lg text-xs font-medium transition ${
                        page === currentPage
                          ? 'bg-violet-600 text-white shadow-sm'
                          : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                      }`}
                    >
                      {page}
                    </button>
                  )
                })}

                <button
                  onClick={() => setPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPage(totalPages)}
                  disabled={currentPage === totalPages}
                  className="p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition"
                >
                  <ChevronsRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}