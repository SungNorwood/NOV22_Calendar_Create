import React, { useState, useEffect } from 'react';
import { 
  Upload, Calendar as CalendarIcon, Layout, Check, ChevronRight, 
  ArrowLeft, Heart, Move, MoreHorizontal, Settings, Download, 
  Printer, Play, Image as ImageIcon, Plus, Trash2, X, Star,
  Menu, Info, Smile, CheckCircle
} from 'lucide-react';

// --- MOCK DATA & ASSETS ---

const MOCK_PHOTOS = [
  { id: 1, url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=400&q=80", orient: 'landscape' },
  { id: 2, url: "https://images.unsplash.com/photo-1529619768328-e37af76c6fe5?auto=format&fit=crop&w=400&q=80", orient: 'portrait' },
  { id: 3, url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80", orient: 'portrait' },
  { id: 4, url: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=400&q=80", orient: 'square' },
  { id: 5, url: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=400&q=80", orient: 'landscape' },
  { id: 6, url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80", orient: 'portrait' },
];

const THEMES = [
  { id: 'minimal', name: 'Clean Minimal', bg: 'bg-white', accent: 'text-indigo-600', grid: 'border-gray-200', font: 'font-sans' },
  { id: 'warm', name: 'Warm Family', bg: 'bg-orange-50', accent: 'text-orange-700', grid: 'border-orange-200', font: 'font-serif' },
  { id: 'bold', name: 'Bold Blocks', bg: 'bg-yellow-50', accent: 'text-blue-600', grid: 'border-black', font: 'font-mono' },
  { id: 'mono', name: 'Monochrome', bg: 'bg-gray-100', accent: 'text-gray-900', grid: 'border-gray-400', font: 'font-sans' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// --- UI COMPONENTS ---

const Button = ({ children, variant = 'primary', className = '', icon: Icon, onClick, ...props }) => {
  const baseStyle = "inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/30 rounded-full px-6 py-2.5",
    secondary: "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 shadow-sm rounded-lg px-4 py-2",
    ghost: "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50 rounded-lg px-4 py-2",
    icon: "p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-gray-700"
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} onClick={onClick} {...props}>
      {Icon && <Icon size={18} className={`${children ? 'mr-2' : ''}`} />}
      {children}
    </button>
  );
};

const Card = ({ children, className = '', active = false }) => (
  <div className={`bg-white rounded-2xl transition-all duration-300 ${active ? 'ring-2 ring-indigo-500 shadow-xl' : 'shadow-sm border border-gray-100 hover:shadow-md'} ${className}`}>
    {children}
  </div>
);

const Badge = ({ children, color = 'indigo' }) => {
  const colors = {
    indigo: "bg-indigo-100 text-indigo-700",
    pink: "bg-pink-100 text-pink-700",
    green: "bg-green-100 text-green-700",
    gray: "bg-gray-100 text-gray-600"
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[color]}`}>
      {children}
    </span>
  );
};

// --- PREVIEW RENDERER ---

const CalendarPagePreview = ({ theme, layout, monthIndex, events, photos }) => {
  // Mock logic to determine start day (just shifting it based on month for visual variety)
  const startDay = (monthIndex + 2) % 7; 
  const daysInMonth = 30 + (monthIndex % 2);
  const weeks = [];
  let day = 1;
  
  for (let i = 0; i < 6; i++) {
    const week = [];
    for (let j = 0; j < 7; j++) {
      if ((i === 0 && j < startDay) || day > daysInMonth) {
        week.push(null);
      } else {
        week.push(day);
        day++;
      }
    }
    weeks.push(week);
    if (day > daysInMonth) break;
  }

  // Slice photos based on month (mock logic)
  const monthlyPhotos = photos.slice(0, 3); 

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
                 key={idx} 
                 className={`relative overflow-hidden ${layout.collageStyle === 'hero' && idx === 0 ? 'col-span-2 row-span-2' : ''} rounded-lg bg-gray-100`}
                 style={{ borderRadius: `${layout.radius}px` }}
               >
                 <img src={p.url} alt="collage" className={`w-full h-full object-cover filter ${layout.filter}`} />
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
            {MONTHS[monthIndex]} 2025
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
               const dayEvents = events.filter(e => e.day === d && e.month === monthIndex);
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
  );
};


// --- MAIN APP COMPONENT ---

export default function CollageCalApp() {
  const [view, setView] = useState('landing'); // landing | builder
  const [step, setStep] = useState(1);
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [events, setEvents] = useState([]);
  
  // Design State
  const [activeTheme, setActiveTheme] = useState(THEMES[0]);
  const [layoutSettings, setLayoutSettings] = useState({
    size: '8.5x11',
    collageStyle: 'grid', // grid, hero, strip
    radius: 8,
    spacing: 4,
    filter: 'none',
    showGuides: false,
    holidays: true,
  });

  // Current Preview State
  const [activeMonth, setActiveMonth] = useState(0);

  // Handlers
  const handleStart = () => setView('builder');
  
  const handleUpload = () => {
    // Simulating batch upload
    const newPhotos = [...uploadedPhotos, ...MOCK_PHOTOS.map(p => ({...p, id: Date.now() + Math.random()}))];
    setUploadedPhotos(newPhotos);
  };

  const handleAddEvent = (day, title, color = 'bg-pink-500') => {
    setEvents([...events, { month: activeMonth, day, title, color }]);
  };

  // --- SUB-VIEWS ---

  const LandingPage = () => (
    <div className="min-h-screen bg-[#0B1120] text-white overflow-x-hidden font-sans">
      {/* Nav */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <CalendarIcon className="text-indigo-500" /> CollageCal
        </div>
        <div className="hidden md:flex gap-8 text-sm text-gray-300 font-medium">
          <a href="#" className="hover:text-white transition">How it works</a>
          <a href="#" className="hover:text-white transition">Pricing</a>
          <a href="#" className="hover:text-white transition">FAQ</a>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" className="text-gray-300 hidden sm:inline-flex">Log in</Button>
          <Button onClick={handleStart}>Create Calendar</Button>
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-fade-in-up">
          <Badge color="indigo">New for 2026</Badge>
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Turn your photos into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500">wall calendar</span>.
          </h1>
          <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
            Create a premium, printable calendar in minutes. Perfect for gifting or organizing your year in style.
          </p>
          
          <ul className="space-y-3 text-gray-300">
            {['Drag & drop your favorite photos', 'Customize layout & holidays', 'Download print-ready PDF'].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                  <Check size={14} />
                </div>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button onClick={handleStart} className="px-8 py-4 text-lg">Start Designing</Button>
            <Button variant="secondary" className="px-8 py-4 text-lg bg-gray-800 border-gray-700 text-white hover:bg-gray-700 hover:text-white">
              <Play size={18} className="mr-2" /> Watch Demo
            </Button>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative isolate">
           <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-pink-500 rounded-full blur-3xl opacity-20 -z-10"></div>
           <div className="relative bg-[#F9FAFB] rounded-2xl p-2 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="bg-white rounded-xl overflow-hidden shadow-inner aspect-[8.5/11]">
                 <div className="h-1/2 bg-gray-100 p-2 grid grid-cols-3 gap-1">
                    <img src={MOCK_PHOTOS[0].url} className="w-full h-full object-cover rounded-tl-lg" />
                    <img src={MOCK_PHOTOS[1].url} className="w-full h-full object-cover" />
                    <img src={MOCK_PHOTOS[5].url} className="w-full h-full object-cover rounded-tr-lg" />
                 </div>
                 <div className="h-1/2 p-6">
                    <div className="h-4 w-32 bg-gray-900 rounded mb-4"></div>
                    <div className="grid grid-cols-7 gap-2">
                       {[...Array(35)].map((_,i) => <div key={i} className="aspect-square bg-gray-100 rounded-sm"></div>)}
                    </div>
                 </div>
              </div>
           </div>
           
           {/* Floating Cards */}
           <div className="absolute -bottom-8 -left-8 bg-white p-3 rounded-xl shadow-xl animate-bounce-slow">
              <div className="flex items-center gap-3">
                 <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <Printer size={20} />
                 </div>
                 <div>
                    <p className="text-gray-900 font-bold text-sm">Walgreens Ready</p>
                    <p className="text-gray-500 text-xs">Standard sizes</p>
                 </div>
              </div>
           </div>
        </div>
      </main>

      {/* Features Grid */}
      <section className="bg-[#0f1629] py-24 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid md:grid-cols-3 gap-12">
              {[
                { icon: Upload, title: 'Easy Upload', desc: 'Drag and drop from your computer or phone.' },
                { icon: Layout, title: 'Smart Layouts', desc: 'Auto-fill collages that look professionally designed.' },
                { icon: Download, title: 'Instant Download', desc: 'Get a high-res PDF instantly. No shipping times.' }
              ].map((f, i) => (
                <div key={i} className="bg-[#1a2236] p-8 rounded-2xl border border-gray-800">
                  <div className="w-12 h-12 bg-indigo-500/10 rounded-lg flex items-center justify-center text-indigo-400 mb-6">
                    <f.icon />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                  <p className="text-gray-400">{f.desc}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-12 text-center text-gray-500 text-sm">
        <p>© 2025 CollageCal. Not affiliated with Walgreens.</p>
      </footer>
    </div>
  );

  // --- STEPS COMPONENTS ---

  const Step1_Upload = () => (
    <div className="h-full flex flex-col md:flex-row gap-6 p-6">
       <div className="md:w-1/3 flex flex-col gap-4">
          <div 
             onClick={handleUpload}
             className="flex-1 min-h-[200px] border-2 border-dashed border-gray-300 hover:border-indigo-500 hover:bg-indigo-50 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-colors group bg-white"
          >
             <div className="w-16 h-16 bg-gray-50 group-hover:bg-indigo-100 rounded-full flex items-center justify-center mb-4 text-gray-400 group-hover:text-indigo-600 transition-colors">
                <Upload size={28} />
             </div>
             <h3 className="text-lg font-semibold text-gray-900">Upload Photos</h3>
             <p className="text-sm text-gray-500 mt-1">JPG or PNG • Max 10MB</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-xl flex gap-3 text-blue-800 text-sm">
             <Info className="flex-shrink-0" size={18} />
             <p>Tip: We recommend 25-30 photos for a full 12-month calendar.</p>
          </div>
       </div>

       <div className="md:w-2/3 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
             <h3 className="font-semibold text-gray-900">Gallery ({uploadedPhotos.length} photos)</h3>
             <div className="flex gap-2">
                <Button variant="ghost" size="sm" onClick={() => setUploadedPhotos([])}>Clear all</Button>
                <Button variant="secondary" size="sm">Auto-select Best</Button>
             </div>
          </div>

          {uploadedPhotos.length === 0 ? (
             <div className="h-64 flex flex-col items-center justify-center text-gray-400">
                <ImageIcon size={48} className="mb-4 opacity-20" />
                <p>No photos yet. Start uploading!</p>
             </div>
          ) : (
             <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3">
                {uploadedPhotos.map((photo, i) => (
                   <div key={photo.id} className="group relative aspect-square rounded-lg overflow-hidden bg-gray-100 cursor-move">
                      <img src={photo.url} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                         <button className="p-1.5 bg-white/20 hover:bg-white rounded-full text-white hover:text-red-500 backdrop-blur-sm"><Heart size={14} /></button>
                         <button className="p-1.5 bg-white/20 hover:bg-white rounded-full text-white hover:text-gray-900 backdrop-blur-sm"><Trash2 size={14} /></button>
                      </div>
                      <div className="absolute top-1 right-1">
                         <div className="w-5 h-5 bg-indigo-500 text-white text-[10px] flex items-center justify-center rounded-full shadow-sm">{i + 1}</div>
                      </div>
                   </div>
                ))}
             </div>
          )}
       </div>
    </div>
  );

  const Step2_Design = () => (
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
                      onClick={() => setActiveTheme(t)}
                      className={`cursor-pointer p-3 rounded-xl border transition-all ${activeTheme.id === t.id ? 'border-indigo-500 ring-1 ring-indigo-500 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'}`}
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
                       onClick={() => setLayoutSettings(s => ({...s, holidays: !s.holidays}))}
                       className={`w-10 h-6 rounded-full transition-colors relative ${layoutSettings.holidays ? 'bg-indigo-600' : 'bg-gray-200'}`}
                     >
                       <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${layoutSettings.holidays ? 'translate-x-4' : ''}`}></div>
                     </button>
                  </div>
                  <div>
                    <span className="text-sm text-gray-700 block mb-2">Collage Style</span>
                    <select 
                      className="w-full text-sm border-gray-200 rounded-lg"
                      value={layoutSettings.collageStyle}
                      onChange={(e) => setLayoutSettings(s => ({...s, collageStyle: e.target.value}))}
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
                       onChange={(e) => setLayoutSettings(s => ({...s, radius: Number(e.target.value)}))}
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
                 onClick={() => setActiveMonth(i)}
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
                  theme={activeTheme} 
                  layout={layoutSettings} 
                  monthIndex={activeMonth}
                  events={events}
                  photos={uploadedPhotos} // In real app, filter for this month
                />
             </div>
         </div>

         {/* Floating Actions */}
         <div className="absolute bottom-6 right-6 flex gap-2">
            <Button 
               variant="secondary" 
               className="shadow-lg backdrop-blur-md bg-white/90"
               onClick={() => setLayoutSettings(s => ({...s, showGuides: !s.showGuides}))}
            >
               {layoutSettings.showGuides ? 'Hide' : 'Show'} Trim Lines
            </Button>
         </div>
      </div>
    </div>
  );

  const Step3_Dates = () => {
    // We reuse the Design layout structure but change the sidebar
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
                   <input type="text" placeholder="Mom's Birthday" className="flex-1 text-sm border-gray-200 rounded shadow-sm focus:ring-indigo-500 focus:border-indigo-500" id="eventInput" />
                   <button 
                     className="bg-indigo-600 text-white rounded p-2 hover:bg-indigo-700"
                     onClick={() => {
                        const input = document.getElementById('eventInput');
                        handleAddEvent(15, input.value || "New Event");
                        input.value = "";
                     }}
                   >
                     <Plus size={16} />
                   </button>
                </div>
                <div className="flex gap-2 mt-2 overflow-x-auto">
                   {['bg-pink-500', 'bg-blue-500', 'bg-green-500', 'bg-orange-500'].map(c => (
                     <div key={c} className={`w-5 h-5 rounded-full cursor-pointer ring-2 ring-offset-1 ring-transparent hover:ring-gray-300 ${c}`}></div>
                   ))}
                </div>
              </div>

              <div className="space-y-2">
                 {events.filter(e => e.month === activeMonth).map((e, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg group">
                       <div className={`w-2 h-2 rounded-full ${e.color}`}></div>
                       <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{e.title}</p>
                          <p className="text-xs text-gray-500">{MONTHS[e.month]} {e.day}</p>
                       </div>
                       <button className="text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          <X size={14} />
                       </button>
                    </div>
                 ))}
                 {events.filter(e => e.month === activeMonth).length === 0 && (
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
             onClick={() => handleAddEvent(Math.floor(Math.random() * 28) + 1, "Click Event")}
           >
              <CalendarPagePreview 
                theme={activeTheme} 
                layout={layoutSettings} 
                monthIndex={activeMonth}
                events={events}
                photos={uploadedPhotos} 
              />
           </div>
        </div>
      </div>
    );
  };

  const Step4_Review = () => {
    const [downloading, setDownloading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleDownload = () => {
      setDownloading(true);
      setTimeout(() => {
        setDownloading(false);
        setSuccess(true);
      }, 2000);
    };

    if (success) {
      return (
        <div className="h-full flex flex-col items-center justify-center p-8 text-center animate-fade-in">
           <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-bounce">
              <CheckCircle size={48} />
           </div>
           <h2 className="text-3xl font-bold text-gray-900 mb-2">Your calendar is ready!</h2>
           <p className="text-gray-500 max-w-md mb-8">The high-resolution PDF has been downloaded. You can now upload this file to Walgreens Photo or any other print service.</p>
           
           <div className="bg-white border border-gray-200 rounded-xl p-6 max-w-md w-full mb-8 text-left shadow-sm">
              <h4 className="font-semibold mb-3 flex items-center gap-2"><Printer size={16} /> How to print:</h4>
              <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                 <li>Go to Walgreens Photo &gt; Calendars.</li>
                 <li>Select "Upload your own design" or "Full Page".</li>
                 <li>Upload the PDF you just downloaded.</li>
                 <li>Pick up same-day at your local store!</li>
              </ol>
           </div>
           
           <Button onClick={() => window.location.reload()}>Start New Calendar</Button>
        </div>
      );
    }

    return (
      <div className="h-full flex flex-col md:flex-row gap-6 p-6">
         {/* Preview Grid */}
         <div className="flex-1 overflow-y-auto">
            <h2 className="text-xl font-bold mb-4 ml-2">Review all 12 Months</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-20">
               {MONTHS.map((m, i) => (
                  <div key={m} className="space-y-2">
                     <p className="text-sm font-medium text-gray-500 pl-1">{m}</p>
                     <div className="aspect-[8.5/11] w-full bg-white shadow rounded-lg overflow-hidden border border-gray-200 transform hover:scale-105 transition-transform duration-300">
                        {/* Miniature Render */}
                        <CalendarPagePreview 
                          theme={activeTheme} 
                          layout={{...layoutSettings, showGuides: false}} 
                          monthIndex={i}
                          events={events}
                          photos={uploadedPhotos} 
                        />
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Export Sidebar */}
         <div className="md:w-80 bg-white rounded-2xl border border-gray-200 shadow-xl p-6 flex flex-col h-fit sticky top-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Export Settings</h3>
            
            <div className="space-y-6">
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Format</label>
                  <div className="flex flex-col gap-2">
                     <label className="flex items-center gap-3 p-3 border border-indigo-200 bg-indigo-50 rounded-lg cursor-pointer">
                        <input type="radio" name="fmt" defaultChecked className="text-indigo-600 focus:ring-indigo-500" />
                        <div>
                           <span className="block text-sm font-medium text-indigo-900">PDF Bundle</span>
                           <span className="block text-xs text-indigo-700">Best for printing</span>
                        </div>
                     </label>
                     <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                        <input type="radio" name="fmt" className="text-indigo-600 focus:ring-indigo-500" />
                        <div>
                           <span className="block text-sm font-medium text-gray-900">JPEG Images</span>
                           <span className="block text-xs text-gray-500">Zip file of 12 images</span>
                        </div>
                     </label>
                  </div>
               </div>

               <div className="pt-4 border-t border-gray-100">
                  <div className="flex justify-between text-sm mb-2">
                     <span className="text-gray-500">Size</span>
                     <span className="font-medium text-gray-900">8.5" x 11"</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                     <span className="text-gray-500">Photos</span>
                     <span className="font-medium text-gray-900">{uploadedPhotos.length}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-4">
                     <span className="text-gray-500">Resolution</span>
                     <span className="font-medium text-gray-900">300 DPI</span>
                  </div>
               </div>

               <Button 
                 className={`w-full py-3 text-lg shadow-xl shadow-indigo-200 ${downloading ? 'opacity-75 cursor-wait' : ''}`}
                 onClick={handleDownload}
               >
                 {downloading ? 'Preparing PDF...' : 'Download Calendar'}
               </Button>
               
               <p className="text-xs text-gray-400 text-center">
                  By downloading, you agree to our Terms of Service.
               </p>
            </div>
         </div>
      </div>
    );
  };

  const BuilderShell = () => (
    <div className="h-screen flex flex-col bg-[#F3F4F6] text-gray-900 font-sans overflow-hidden">
      {/* Top Header */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-20 flex-shrink-0">
        <div className="flex items-center gap-4">
           <button onClick={() => setView('landing')} className="text-gray-400 hover:text-gray-700 transition-colors">
              <ArrowLeft size={20} />
           </button>
           <h1 className="font-bold text-lg tracking-tight">Untitled Calendar 2026</h1>
           <Badge color="gray">Draft</Badge>
        </div>
        <div className="flex items-center gap-3">
           <span className="text-sm text-gray-500 hidden sm:inline">Last saved just now</span>
           <div className="h-8 w-px bg-gray-200 mx-2 hidden sm:block"></div>
           <Button variant="ghost" size="icon"><Settings size={20} /></Button>
           <Button variant="primary" className="px-4 py-1.5 text-sm" onClick={() => setStep(4)}>Preview</Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
         {/* Left Stepper (Desktop) */}
         <aside className="w-20 lg:w-64 bg-white border-r border-gray-200 flex flex-col hidden md:flex z-10">
            <nav className="flex-1 p-4 space-y-2">
               {[
                 { id: 1, label: 'Photos', icon: Upload },
                 { id: 2, label: 'Design', icon: Layout },
                 { id: 3, label: 'Dates', icon: CalendarIcon },
                 { id: 4, label: 'Review', icon: Check }
               ].map((s) => (
                 <button
                   key={s.id}
                   onClick={() => setStep(s.id)}
                   className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${step === s.id ? 'bg-[#0B1120] text-white shadow-lg' : 'text-gray-500 hover:bg-gray-50'}`}
                 >
                    <s.icon size={20} className={step === s.id ? 'text-indigo-400' : ''} />
                    <span className="font-medium hidden lg:inline">{s.label}</span>
                    {step > s.id && <Check size={16} className="ml-auto text-green-500 hidden lg:block" />}
                 </button>
               ))}
            </nav>
            <div className="p-4 border-t border-gray-100 hidden lg:block">
               <div className="bg-indigo-50 rounded-xl p-4">
                  <p className="text-xs font-bold text-indigo-900 uppercase mb-1">Status</p>
                  <div className="w-full bg-indigo-200 rounded-full h-1.5 mb-2">
                     <div className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500" style={{ width: `${step * 25}%` }}></div>
                  </div>
                  <p className="text-xs text-indigo-700">{step} of 4 steps completed</p>
               </div>
            </div>
         </aside>

         {/* Mobile Stepper (Top) */}
         <div className="md:hidden w-full bg-white border-b border-gray-200 flex justify-between px-4 py-3 overflow-x-auto absolute top-0 left-0 right-0 z-30 mt-16">
            {[1, 2, 3, 4].map(s => (
               <button 
                 key={s} 
                 onClick={() => setStep(s)}
                 className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === s ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}
               >
                 {s}
               </button>
            ))}
         </div>

         {/* Main Workspace */}
         <main className="flex-1 overflow-hidden relative pt-14 md:pt-0">
            {step === 1 && <Step1_Upload />}
            {step === 2 && <Step2_Design />}
            {step === 3 && <Step3_Dates />}
            {step === 4 && <Step4_Review />}
         </main>
      </div>
      
      {/* Bottom Bar */}
      <footer className="h-16 bg-white border-t border-gray-200 flex items-center justify-between px-6 z-20 flex-shrink-0">
         <Button variant="ghost" onClick={() => setStep(Math.max(1, step - 1))} disabled={step === 1}>
            Back
         </Button>
         <div className="hidden sm:flex flex-col items-center">
             <span className="text-sm font-medium text-gray-900">8.5x11 Portrait · Jan 2026 Start</span>
         </div>
         <Button 
            className="px-6" 
            onClick={() => setStep(Math.min(4, step + 1))} 
            disabled={step === 4}
         >
            {step === 4 ? 'Finish' : 'Next Step'} <ChevronRight size={16} className="ml-1" />
         </Button>
      </footer>
    </div>
  );

  return view === 'landing' ? <LandingPage /> : <BuilderShell />;
}