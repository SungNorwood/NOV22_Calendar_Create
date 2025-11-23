import { useState } from 'react'
import { Plus, X, Info } from 'lucide-react'
import type { Theme, LayoutSettings, Photo, CalendarEvent } from '../../types'
import { MONTHS } from '../../constants'
import CalendarPagePreview from '../calendar/CalendarPagePreview'

interface Step3DatesProps {
  activeMonth: number
  events: CalendarEvent[]
  photos: Photo[]
  theme: Theme
  layoutSettings: LayoutSettings
  onAddEvent: (day: number, title: string, color?: string) => void
  onRemoveEvent: (index: number) => void
}

export default function Step3Dates({
  activeMonth,
  events,
  photos,
  theme,
  layoutSettings,
  onAddEvent,
  onRemoveEvent
}: Step3DatesProps) {
  const [eventInput, setEventInput] = useState('')
  const [selectedColor, setSelectedColor] = useState('bg-pink-500')

  const handleAddEvent = () => {
    if (eventInput.trim()) {
      onAddEvent(15, eventInput.trim(), selectedColor)
      setEventInput('')
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAddEvent()
    }
  }

  const monthEvents = events.filter(e => e.month === activeMonth)

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-6">
      {/* Event Sidebar */}
      <div className="md:w-80 flex-shrink-0 bg-white rounded-2xl border border-gray-200 shadow-sm flex flex-col h-full">
        <div className="p-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900">Events for {MONTHS[activeMonth]}</h3>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-gray-50 p-3 rounded-lg border border-gray-100">
            <label className="text-xs font-medium text-gray-500 uppercase">Quick Add</label>
            <div className="flex gap-2 mt-2">
              <input 
                type="text" 
                placeholder="Mom's Birthday" 
                className="flex-1 text-sm border-gray-200 rounded shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2 border"
                value={eventInput}
                onChange={(e) => setEventInput(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button 
                className="bg-indigo-600 text-white rounded p-2 hover:bg-indigo-700 transition-colors"
                onClick={handleAddEvent}
                aria-label="Add event"
              >
                <Plus size={16} />
              </button>
            </div>
            <div className="flex gap-2 mt-2 overflow-x-auto">
              {['bg-pink-500', 'bg-blue-500', 'bg-green-500', 'bg-orange-500'].map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedColor(c)}
                  className={`w-5 h-5 rounded-full cursor-pointer ring-2 ring-offset-1 ${selectedColor === c ? 'ring-gray-400' : 'ring-transparent'} hover:ring-gray-300 ${c}`}
                  aria-label={`Select ${c} color`}
                ></button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {monthEvents.map((e, i) => (
              <div key={i} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg group">
                <div className={`w-2 h-2 rounded-full ${e.color}`}></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{e.title}</p>
                  <p className="text-xs text-gray-500">{MONTHS[e.month]} {e.day}</p>
                </div>
                <button 
                  className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => onRemoveEvent(i)}
                  aria-label="Remove event"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            {monthEvents.length === 0 && (
              <p className="text-sm text-gray-400 text-center py-4">No events yet.</p>
            )}
          </div>
        </div>
      </div>

      {/* Calendar Interaction Area */}
      <div className="flex-1 bg-gray-50 rounded-2xl border border-gray-200 flex flex-col items-center justify-center p-8 overflow-y-auto">
        <div className="bg-blue-50 text-blue-800 text-sm px-4 py-2 rounded-full mb-4 flex items-center gap-2">
          <Info size={16} /> Click any day on the calendar to add an event.
        </div>
        
        <div 
          className="aspect-[8.5/11] h-full max-h-[700px] shadow-2xl cursor-pointer"
          onClick={() => onAddEvent(Math.floor(Math.random() * 28) + 1, "Click Event")}
        >
          <CalendarPagePreview 
            theme={theme} 
            layout={layoutSettings} 
            monthIndex={activeMonth}
            events={events}
            photos={photos} 
          />
        </div>
      </div>
    </div>
  )
}

