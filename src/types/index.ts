export interface Photo {
  id: number | string
  url: string
  orient?: 'landscape' | 'portrait' | 'square'
}

export interface Theme {
  id: string
  name: string
  bg: string
  accent: string
  grid: string
  font: string
}

export interface LayoutSettings {
  size: string
  collageStyle: 'grid' | 'hero' | 'strip'
  radius: number
  spacing: number
  filter: string
  showGuides: boolean
  holidays: boolean
}

export interface CalendarEvent {
  month: number
  day: number
  title: string
  color: string
}

