import { Home, Users, CreditCard, Settings, Moon, LogOut, Menu } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

const NAV_ITEMS = [
  { label: 'Asosiy', icon: Home },
  { label: 'Guruhlarim', icon: Users },
  
  { label: 'Sozlamalar', icon: Settings }
]

export default function Sidebar() {
  const { sidebarOpen, setSidebarOpen, activePage, setActivePage, toggleDarkMode, darkMode } = useAppStore()

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full z-30 flex flex-col
          bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800
          transition-all duration-300
          ${sidebarOpen ? 'w-64' : 'w-0 overflow-hidden lg:w-16'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-gray-100 dark:border-gray-800 min-h-[72px]">
          <div className="w-10 h-10 bg-gray-900 dark:bg-white rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white dark:text-gray-900 font-bold text-xs leading-none text-center">
              EDU<br />NEX
            </span>
          </div>
          {sidebarOpen && (
            <div>
              <p className="font-bold text-gray-900 dark:text-white text-sm">EDUNEX</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">O'qituvchi paneli</p>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ label, icon: Icon }) => (
            <button
              key={label}
              onClick={() => setActivePage(label)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                ${activePage === label
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                }
              `}
            >
              <Icon size={20} className="flex-shrink-0" />
              {sidebarOpen && <span>{label}</span>}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-gray-100 dark:border-gray-800 space-y-1">
          <button
            onClick={toggleDarkMode}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <Moon size={20} className="flex-shrink-0" />
            {sidebarOpen && <span>Tun rejimi</span>}
          </button>
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <LogOut size={20} className="flex-shrink-0" />
            {sidebarOpen && <span>Chiqish</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
