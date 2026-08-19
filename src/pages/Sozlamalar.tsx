import { useState, useEffect } from 'react'
import { Phone, Calendar, MapPin, BookOpen, Pencil, Check } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

export default function Sozlamalar() {
  const { profile, isEditingProfile, setProfile, setEditingProfile } = useAppStore()

  // Tahrirlash paytida vaqtinchalik ma'lumotlarni saqlash
  const [formData, setFormData] = useState(profile)

  useEffect(() => {
    setFormData(profile)
  }, [profile, isEditingProfile])

  const fields = [
    { key: 'phone', label: 'Telefon', icon: Phone, placeholder: '+998 90 123 45 67' },
    { key: 'birthDate', label: "Tug'ilgan sana", icon: Calendar, placeholder: '01.01.1990' },
    { key: 'address', label: 'Manzil', icon: MapPin, placeholder: 'Toshkent, Uzbekistan' },
    { key: 'subject', label: 'Fan', icon: BookOpen, placeholder: 'Dasturlash' },
  ] as const

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    setProfile(formData)
    setEditingProfile(false)
  }

  const handleCancel = () => {
    setFormData(profile)
    setEditingProfile(false)
  }

  return (
    <div className="max-w-xl space-y-5 text-gray-100">
      {/* Profile header card */}
      <div className="bg-[#132247] border border-[#1e3266] rounded-2xl p-5 flex items-center gap-4 shadow-lg">
        <div className="w-14 h-14 rounded-full bg-[#1e315e] border border-white/10 flex items-center justify-center text-white font-bold text-lg shrink-0">
          {((isEditingProfile ? formData.name : profile.name) || 'US').slice(0, 2).toUpperCase()}
        </div>

        <div className="flex-1 min-w-0">
          {isEditingProfile ? (
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Ism va familiya"
              className="bg-[#0b1329] text-white font-bold text-base px-3 py-1 rounded-lg outline-none border border-blue-500/50 w-full mb-1 placeholder-gray-500"
            />
          ) : (
            <h2 className="text-white font-bold text-lg truncate">{profile.name}</h2>
          )}

          <p className="text-blue-200/60 text-sm truncate">
            {profile.role || "O'qituvchi"} · {isEditingProfile ? (formData.subject || formData.category) : (profile.subject || profile.category)} · {profile.experience || '3 yil'}
          </p>
        </div>

        <button
          onClick={() => (isEditingProfile ? handleSave() : setEditingProfile(true))}
          className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition shrink-0"
          title={isEditingProfile ? "Saqlash" : "Tahrirlash"}
        >
          {isEditingProfile ? <Check size={18} className="text-emerald-400" /> : <Pencil size={18} />}
        </button>
      </div>

      {/* Ma'lumotlar card */}
      <div className="bg-[#0d1630] rounded-2xl border border-[#1a2952] overflow-hidden shadow-lg">
        <div className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider border-b border-[#1a2952] bg-[#0a1024]">
          MA'LUMOTLAR
        </div>

        <div className="divide-y divide-[#1a2952]">
          {fields.map(({ key, label, icon: Icon, placeholder }) => {
            const currentValue = (isEditingProfile ? formData[key as keyof typeof formData] : profile[key as keyof typeof profile]) || ''

            return (
              <div key={key} className="flex items-center justify-between gap-4 px-5 py-3.5">
                <div className="flex items-center gap-3 shrink-0">
                  <Icon size={18} className="text-blue-400" />
                  <span className="text-sm text-gray-300 font-medium">{label}</span>
                </div>

                {isEditingProfile ? (
                  <input
                    type="text"
                    value={formData[key as keyof typeof formData] || ''}
                    onChange={(e) => handleChange(key, e.target.value)}
                    placeholder={placeholder}
                    className="w-1/2 text-sm text-right bg-[#142348] text-white px-3 py-1 rounded-lg border border-blue-500/40 focus:border-blue-400 focus:outline-none placeholder-gray-500 transition"
                  />
                ) : (
                  <span className="text-sm text-right text-gray-200 font-medium truncate">
                    {currentValue || <span className="text-gray-500">{placeholder}</span>}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Action buttons during edit mode */}
      {isEditingProfile && (
        <div className="flex gap-3 pt-1">
          <button
            onClick={handleCancel}
            className="flex-1 py-2.5 bg-[#162345] hover:bg-[#1d2e5a] text-gray-300 text-sm font-medium rounded-xl border border-[#23376b] transition"
          >
            Bekor qilish
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl shadow-md transition"
          >
            Saqlash
          </button>
        </div>
      )}
    </div>
  )
}