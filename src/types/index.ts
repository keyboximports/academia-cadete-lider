export type IconName = 'pin' | 'mail' | 'whatsapp' | 'menu' | 'close' | 'check' | 'alert'

export interface NavItem {
  label: string
  to: string
}

export interface Program {
  area: 'Física' | 'Académica'
  title: string
  description: string
  topics: string[]
}

export interface Facility {
  image: string
  title: string
  alt: string
}

export interface Plan {
  id: string
  name: string
  price: number
  period: string
  features: string[]
  featured?: boolean
}
