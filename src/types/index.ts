export type IconName =
  | 'circuit'
  | 'stopwatch'
  | 'target'
  | 'brain'
  | 'book'
  | 'compass'
  | 'waves'
  | 'pin'
  | 'mail'
  | 'whatsapp'
  | 'menu'
  | 'close'
  | 'check'
  | 'alert'

export interface NavItem {
  label: string
  to: string
}

export interface Program {
  icon: IconName
  area: 'Física' | 'Académica'
  title: string
  description: string
  topics: string[]
}

export interface Stat {
  value: string
  label: string
}

export interface Testimonial {
  quote: string
  author: string
  detail: string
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
