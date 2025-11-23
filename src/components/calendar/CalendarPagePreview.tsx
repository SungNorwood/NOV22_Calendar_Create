import { Image as ImageIcon } from 'lucide-react'
import type { Theme, LayoutSettings, CalendarEvent, Photo } from '../../types'
import { MONTHS } from '../../constants'

interface CalendarPagePreviewProps {
  theme: Theme
  layout: LayoutSettings
  monthIndex: number
  events: CalendarEvent[]
  photos: Photo[]
}

export default function CalendarPagePreview({ 
  theme, 
  layout, 
  monthIndex, 
  events, 
  photos 
}: CalendarPagePreviewProps) {
  // Mock logic to determine start day (just shifting it based on month for visual variety)
  const startDay = (monthIndex + 2) % 7
  const daysInMonth = 30 + (monthIndex % 2)
  const weeks: (number | null)[][] = []
  let day = 1
  
  for (let i = 0; i < 6; i++) {
    const week: (number | null)[] = []
    for (let j = 0; j < 7; j++) {
      if ((i === 0 && j < startDay) || day > daysInMonth) {
        week.push(null)
      } else {
        week.push(day)
        day++
      }
    }
    weeks.push(week)
    if (day > daysInMonth) break
  }

  // Slice photos based on month (mock logic)
  const monthlyPhotos = photos.slice(0, 3)

  return (
    <div className={`w-full h-full bg-white shadow-2xl overflow-hidden flex flex-col relative ${theme.font} transition-colors duration-300`}>
      {/* Print Safety Guidelines (Overlay) */}
      {layout.showGuides && (
        <div className="absolute inset-0 border-[8px] border-red-500/10 pointer-events-none z-50">
          <div className="absolute inset-[8px] border border-blue-400/30 border-dashed opacity-50"></div>
        </div>
      )}

      {/* Top: Photo Collage */}
      <div className={`h-[50%] p-4 ${theme.bg}`}>
        <div className={`w-full h-full grid gap-2 ${layout.collageStyle === 'grid' ? 'grid-cols-2 grid-rows-2' : 'grid-cols-3 grid-rows-1'}`}>
          {monthlyPhotos.length > 0 ? (
            monthlyPhotos.map((p, idx) => (
              <div 
                key={p.id} 
                className={`relative overflow-hidden ${layout.collageStyle === 'hero' && idx === 0 ? 'col-span-2 row-span-2' : ''} rounded-lg bg-gray-100`}
                style={{ borderRadius: `${layout.radius}px` }}
              >
                <img src={p.url} alt={`Calendar collage ${idx + 1}`} className={`w-full h-full object-cover filter ${layout.filter}`} />
              </div>
            ))
          ) : (
            <div className="col-span-full row-span-full flex items-center justify-center bg-gray-100 text-gray-400 border-2 border-dashed rounded-xl">
              <ImageIcon className="mr-2 opacity-50" /> Add photos in Step 1
            </div>
          )}
        </div>
      </div>

      {/* Bottom: Calendar Grid */}
      <div className="h-[50%] px-8 py-6 flex flex-col">
        <div className="flex justify-between items-end mb-4 border-b-2 border-gray-100 pb-2">
          <h2 className={`text-4xl font-bold ${theme.accent} uppercase tracking-tight`}>
            {MONTHS[monthIndex]} 2026
          </h2>
          <span className="text-gray-400 text-sm font-medium">CollageCal</span>
        </div>

        <div className="grid grid-cols-7 mb-2">
          {['S','M','T','W','T','F','S'].map(d => (
            <div key={d} className="text-center text-xs font-bold text-gray-400 uppercase">{d}</div>
          ))}
        </div>
        
        <div className={`flex-1 grid grid-cols-7 grid-rows-5 gap-px bg-gray-100 border ${theme.grid}`}>
          {weeks.map((week, wIdx) => 
            week.map((d, dIdx) => {
              const dayEvents = events.filter(e => e.day === d && e.month === monthIndex)
              return (
                <div key={`${wIdx}-${dIdx}`} className={`bg-white relative p-1 ${!d ? 'bg-gray-50/50' : ''}`}>
                  {d && (
                    <>
                      <span className={`text-sm font-medium ${[0,6].includes(dIdx) ? 'text-gray-400' : 'text-gray-800'}`}>{d}</span>
                      <div className="flex flex-col gap-0.5 mt-1">
                        {dayEvents.map((ev, i) => (
                          <div key={i} className={`h-1.5 w-full rounded-full ${ev.color || 'bg-indigo-400'}`} title={ev.title}></div>
                        ))}
                        {layout.holidays && d === 15 && <div className="text-[9px] text-gray-400 leading-none truncate">Holiday</div>}
                      </div>
                    </>
                  )}
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

