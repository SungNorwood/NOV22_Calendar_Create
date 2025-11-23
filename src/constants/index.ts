import type { Photo, Theme } from '../types'

export const MOCK_PHOTOS: Photo[] = [
  { id: 1, url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=400&q=80", orient: 'landscape' },
  { id: 2, url: "https://images.unsplash.com/photo-1529619768328-e37af76c6fe5?auto=format&fit=crop&w=400&q=80", orient: 'portrait' },
  { id: 3, url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80", orient: 'portrait' },
  { id: 4, url: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=400&q=80", orient: 'square' },
  { id: 5, url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=400&q=80", orient: 'landscape' },
  { id: 6, url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80", orient: 'portrait' },
]

export const THEMES: Theme[] = [
  { id: 'minimal', name: 'Clean Minimal', bg: 'bg-white', accent: 'text-indigo-600', grid: 'border-gray-200', font: 'font-sans' },
  { id: 'warm', name: 'Warm Family', bg: 'bg-orange-50', accent: 'text-orange-700', grid: 'border-orange-200', font: 'font-serif' },
  { id: 'bold', name: 'Bold Blocks', bg: 'bg-yellow-50', accent: 'text-blue-600', grid: 'border-black', font: 'font-mono' },
  { id: 'mono', name: 'Monochrome', bg: 'bg-gray-100', accent: 'text-gray-900', grid: 'border-gray-400', font: 'font-sans' },
]

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const

