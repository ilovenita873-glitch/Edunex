import { Users, Layers, CalendarCheck, Star } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Xayrli tong,'
  if (h < 17) return 'Xayrli kun,'
  return 'Xayrli kech,'
}

function formatDate() {
  return new Date().toLocaleDateString('uz-UZ', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })
}

export default function Dashboard() {
  const { profile, stats, teachers } = useAppStore()

  const statCards = [
    {
      label: "Faol o'quvchilar",
      value: stats.activeStudents,
      icon: Users,
      color: 'text-blue-500',
      iconBg: 'bg-blue-50 dark:bg-blue-900/30',
    },
    {
      label: 'Guruhlar',
      value: stats.groups,
      icon: Layers,
      color: 'text-purple-500',
      iconBg: 'bg-purple-50 dark:bg-purple-900/30',
    },
    {
      label: 'Davomat (30 kun)',
      value: `${stats.attendance}%`,
      icon: CalendarCheck,
      color: 'text-green-500',
      iconBg: 'bg-green-50 dark:bg-green-900/30',
    },
    {
      label: "O'rtacha baho",
      value: `${stats.averageGrade}%`,
      icon: Star,
      color: 'text-amber-500',
      iconBg: 'bg-amber-50 dark:bg-amber-900/30',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Hero banner */}
      <div className="relative bg-gradient-to-br from-[#0f1f45] via-[#1a2f6e] to-[#0f1f45] rounded-2xl p-8 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="absolute right-8 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gray-600/60 border-4 border-white/10" />
        <div className="relative z-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-400 bg-green-400/15 px-3 py-1 rounded-full mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            ONLINE
          </span>
          <p className="text-white/70 text-lg">{getGreeting()}</p>
          <h1 className="text-white text-4xl font-bold mt-1">{profile.name}</h1>
          <div className="flex items-center gap-2 mt-3 text-white/60 text-sm">
            <CalendarCheck size={14} />
            <span>{formatDate()}</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon, color, iconBg }) => (
          <div
            key={label}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-9 h-9 rounded-xl ${iconBg} flex items-center justify-center`}>
                <Icon size={18} className={color} />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">{label}</p>
            </div>
            <p className={`text-3xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      {/* Team - Marquee */}
      <div>
        <h2 className="text-base font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
          <Layers size={18} className="text-gray-400" />
          Bizning Jamoa
        </h2>
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              display: 'flex',
              gap: '12px',
              width: 'max-content',
              animation: 'marquee 20s linear infinite',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.animationPlayState = 'paused'
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.animationPlayState = 'running'
            }}
          >
            {[...teachers, ...teachers].map((t, i) => (
              <div
                key={i}
                style={{ flexShrink: 0, width: '144px' }}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 flex flex-col items-center text-center gap-2"
              >
                <div
                  className={`w-14 h-14 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-lg`}
                >
                  {t.initials}
                </div>
                <p className="text-xs font-medium text-gray-800 dark:text-white leading-tight line-clamp-2">
                  {t.name}
                </p>
                <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 tracking-wide">
                  {t.subject}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}