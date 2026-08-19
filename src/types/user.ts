export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  age: number
  role: string
  image: string
  username: string
  phone: string
  company: {
    name: string
    title: string
    department: string
  }
}

export type UserStatus = 'Active' | 'Inactive' | 'Offline'

export interface UserWithStatus extends User {
  status: UserStatus
}