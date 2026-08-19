export interface Teacher {
  id: string
  name: string
  subject: string
  avatar?: string
  initials: string
  color: string
}

export interface Stats {
  activeStudents: number
  groups: number
  attendance: number
  averageGrade: number
}

export interface ProfileData {
  name: string
  role: string
  category: string
  experience: string
  phone: string
  birthDate: string
  address: string
  subject: string
}
