import type { UserStatus } from '../types/user'

const statusConfig: Record<
  UserStatus,
  { label: string; className: string }
> = {
  Active: {
    label: 'ACTIVE',
    className:
      'bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold',
  },
  Inactive: {
    label: 'INACTIVE',
    className:
      'bg-amber-50 text-amber-700 border border-amber-200 font-semibold',
  },
  Offline: {
    label: 'OFFLINE',
    className: 'bg-red-50 text-red-500 border border-red-200 font-semibold',
  },
}

interface StatusBadgeProps {
  status: UserStatus
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]
  return (
    <span
      className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs tracking-wide ${config.className}`}
    >
      {config.label}
    </span>
  )
}
