import { Theme, LayoutSettings, Photo, CalendarEvent } from '../../types'
import { THEMES, MONTHS } from '../../constants'
import CalendarPagePreview from '../calendar/CalendarPagePreview'
import Button from '../ui/Button'

interface Step2DesignProps {
  theme: Theme
  layoutSettings: LayoutSettings
  activeMonth: number
  photos: Photo[]
  events: CalendarEvent[]
  onThemeChange: (theme: Theme) => void
  onLayoutChange: (settings: LayoutSettings) => void
  onMonthChange: (month: number) => void
}

export default function Step2Design({
  theme,
  layoutSettings,
  activeMonth,
  photos,
  events,
  onThemeChange,
  onLayoutChange,
  onMonthChange
}: Step2DesignProps) {
  return (
    <div className="h-full flex flex-col md:flex-row gap-0 md:gap-6 p-0 md:p-6 overflow-hidden">
      {/* Controls */}
      <div className="md:w-80 flex-shrink-0 bg-white md:rounded-2xl border-b md:border border-gray-200 md:shadow-sm overflow-y-auto h-1/3 md:h-full">
        <div className="p-5 space-y-8">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">Theme</label>
            <div className="grid grid-cols-2 gap-3">
              {THEMES.map(t => (
                <div 
                  key={t.id}
                  onClick={() => onThemeChange(t)}
                  className={`cursor-pointer p-3 rounded-xl border transition-all ${theme.id === t.id ? 'border-indigo-500 ring-1 ring-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-4 h-4 rounded-full ${t.id === 'bold' ? 'bg-blue-500' : 'bg-gray-800'}`}></div>
                    <span className="text-sm font-medium">{t.name}</span>
                  </div>
                  <div className="h-12 bg-white rounded border border-gray-100 p-1 flex flex-col gap-1">
                    <div className="h-1/2 bg-gray-100 rounded-sm"></div>
                    <div className="h-1/2 grid grid-cols-7 gap-px bg-gray-50">
                      {[...Array(7)].map((_,i) => <div key={i} className="bg-white"></div>)}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 block">Layout</label>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Show holidays</span>
                <button 
                  onClick={() => onLayoutChange({...layoutSettings, holidays: !layoutSettings.holidays})}
                  className={`w-10 h-6 rounded-full transition-colors relative ${layoutSettings.holidays ? 'bg-indigo-600' : 'bg-gray-200'}`}
                  aria-label="Toggle holidays"
                >
                  <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${layoutSettings.holidays ? 'translate-x-4' : ''}`}></div>
                </button>
              </div>
              <div>
                <span className="text-sm text-gray-700 block mb-2">Collage Style</span>
                <select 
                  className="w-full text-sm border-gray-200 rounded-lg p-2 border"
                  value={layoutSettings.collageStyle}
                  onChange={(e) => onLayoutChange({...layoutSettings, collageStyle: e.target.value as 'grid' | 'hero' | 'strip'})}
                >
                  <option value="grid">Classic Grid</option>
                  <option value="hero">Hero + Grid</option>
                  <option value="strip">Photo Strip</option>
                </select>
              </div>
              <div>
                <span className="text-sm text-gray-700 block mb-2">Corner Radius</span>
                <input 
                  type="range" min="0" max="24" 
                  value={layoutSettings.radius}
                  onChange={(e) => onLayoutChange({...layoutSettings, radius: Number(e.target.value)})}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Area */}
      <div className="flex-1 bg-gray-50 md:rounded-2xl border border-gray-200 flex flex-col relative overflow-hidden">
        {/* Month Selector */}
        <div className="h-14 border-b border-gray-200 bg-white flex items-center px-4 gap-2 overflow-x-auto scrollbar-hide">
          {MONTHS.map((m, i) => (
            <button 
              key={m}
              onClick={() => onMonthChange(i)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${activeMonth === i ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Canvas */}
        <div className="flex-1 flex items-center justify-center p-4 md:p-8 overflow-y-auto">
          <div className="aspect-[8.5/11] h-full max-h-[700px] shadow-2xl transition-all duration-500 ease-in-out">
            <CalendarPagePreview 
              theme={theme} 
              layout={layoutSettings} 
              monthIndex={activeMonth}
              events={events}
              photos={photos}
            />
          </div>
        </div>

        {/* Floating Actions */}
        <div className="absolute bottom-6 right-6 flex gap-2">
          <Button 
            variant="secondary" 
            className="shadow-lg backdrop-blur-md bg-white/90"
            onClick={() => onLayoutChange({...layoutSettings, showGuides: !layoutSettings.showGuides})}
          >
            {layoutSettings.showGuides ? 'Hide' : 'Show'} Trim Lines
          </Button>
        </div>
      </div>
    </div>
  )
}

