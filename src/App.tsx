import { Menu } from 'lucide-react'
import { useAppStore } from './store/useAppStore'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Guruhlarim from './pages/Guruhlarim'

import Sozlamalar from './pages/Sozlamalar'

function PageContent() {
  const { activePage } = useAppStore()
  switch (activePage) {
    case 'Asosiy': return <Dashboard />
    case 'Guruhlarim': return <Guruhlarim />
    
    case 'Sozlamalar': return <Sozlamalar />
    default: return <Dashboard />
  }
}

export default function App() {
  const { sidebarOpen, setSidebarOpen, darkMode, activePage } = useAppStore()

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
        <Sidebar />

        {/* Main */}
        <div
          className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'lg:ml-16'}`}
        >
          {/* Topbar */}
          <header className="sticky top-0 z-10 bg-gray-50/80 dark:bg-gray-950/80 backdrop-blur border-b border-gray-100 dark:border-gray-800 px-4 lg:px-6 h-16 flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-sm font-semibold text-gray-800 dark:text-white">{activePage}</h1>
          </header>

          {/* Content */}
          <main className="p-4 lg:p-6">
            <PageContent />
          </main>
        </div>
      </div>
    </div>
  )
}
