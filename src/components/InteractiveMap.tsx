import { useState } from 'react';
import { MapPin, School, Store, Landmark, Compass, HelpCircle } from 'lucide-react';

interface MapLocation {
  id: string;
  name: string;
  description: string;
  type: 'pharmacy' | 'landmark' | 'road' | 'education';
  icon: any;
  x: number; // Percentage from left
  y: number; // Percentage from top
}

export default function InteractiveMap() {
  const [activeLocation, setActiveLocation] = useState<MapLocation | null>({
    id: 'kiwi',
    name: 'Kiwi Pharmacy (Saktigarh Main Road)',
    description: 'Our physical hub. Visit us for prescription fulfillment, skin ingredient education, and clinical OTC wellness guidance. Located on Saktigarh Main Road.',
    type: 'pharmacy',
    icon: MapPin,
    x: 50,
    y: 45
  });

  const locations: MapLocation[] = [
    {
      id: 'kiwi',
      name: 'Kiwi Pharmacy',
      description: 'Our physical hub. Visit us for prescription fulfillment, skin ingredient education, and clinical OTC wellness guidance. Located on Saktigarh Main Road.',
      type: 'pharmacy',
      icon: MapPin,
      x: 50,
      y: 45
    },
    {
      id: 'school',
      name: 'Saktigarh Balika Vidyalaya',
      description: 'Key community landmark located nearby. We partner on skin health awareness drives and community first-aid guidance here.',
      type: 'education',
      icon: School,
      x: 35,
      y: 25
    },
    {
      id: 'bazar',
      name: 'Saktigarh Market Area',
      description: 'The energetic shopping heart of the neighborhood. Serving daily wellness, healthcare products, and skin essentials to local residents.',
      type: 'landmark',
      icon: Store,
      x: 70,
      y: 65
    },
    {
      id: 'mahananda',
      name: 'Mahananda River Bridge Link',
      description: 'Connecting Saktigarh to the wider Siliguri metropolitan area, enabling rapid health supply logistics across North Bengal.',
      type: 'road',
      icon: Compass,
      x: 15,
      y: 75
    }
  ];

  return (
    <div id="interactive-map-container" className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left: Map Canvas */}
        <div className="flex-1">
          <div className="relative aspect-video w-full rounded-xl bg-teal-50/40 border border-teal-100 overflow-hidden flex items-center justify-center select-none">
            {/* Ambient Siliguri grid visual lines */}
            <svg className="absolute inset-0 w-full h-full stroke-teal-100/40" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              {/* stylized river */}
              <path d="M -50,150 Q 150,120 250,220 T 550,250 T 800,450" fill="none" stroke="rgba(20, 184, 166, 0.15)" strokeWidth="12" />
              {/* stylized roads */}
              <line x1="0" y1="120" x2="800" y2="120" stroke="rgba(100, 116, 139, 0.12)" strokeWidth="8" />
              <line x1="400" y1="0" x2="400" y2="450" stroke="rgba(100, 116, 139, 0.12)" strokeWidth="10" />
            </svg>

            {/* Area labels */}
            <div className="absolute top-4 left-6 text-[10px] font-mono uppercase tracking-widest text-teal-600 font-bold bg-teal-50/80 px-2 py-0.5 rounded border border-teal-100">
              Saktigarh (Ward 31), Siliguri
            </div>
            
            <div className="absolute bottom-4 right-6 text-[10px] font-mono text-gray-400">
              *Interactive Neighborhood Matrix*
            </div>

            {/* Map Markers */}
            {locations.map((loc) => {
              const IconComponent = loc.icon;
              const isSelected = activeLocation?.id === loc.id;
              
              return (
                <button
                  key={loc.id}
                  id={`marker-${loc.id}`}
                  onClick={() => setActiveLocation(loc)}
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer focus:outline-hidden"
                >
                  <div className={`relative flex items-center justify-center p-2.5 rounded-full transition-all duration-300 ${
                    isSelected 
                      ? 'bg-teal-600 text-white scale-110 shadow-lg shadow-teal-600/30 ring-4 ring-teal-100' 
                      : 'bg-white text-gray-700 hover:bg-teal-50 hover:text-teal-600 border border-gray-200 shadow-xs'
                  }`}>
                    <IconComponent className="h-5 w-5" />
                    
                    {/* Glowing effect for Kiwi Pharmacy */}
                    {loc.id === 'kiwi' && (
                      <span className="absolute -inset-1 rounded-full border-2 border-teal-500 animate-ping opacity-25"></span>
                    )}
                  </div>
                  
                  {/* Tooltip on hover */}
                  <span className="absolute top-11 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-all duration-200 bg-gray-900 text-white text-[11px] font-medium py-1 px-2.5 rounded whitespace-nowrap shadow-md z-30">
                    {loc.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Info Panel */}
        <div className="w-full lg:w-80 flex flex-col justify-between">
          <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 h-full flex flex-col justify-between">
            {activeLocation ? (
              <div id="map-location-details" className="animate-fadeIn">
                <span className={`inline-block text-[10px] font-mono uppercase font-semibold px-2 py-0.5 rounded mb-3 ${
                  activeLocation.type === 'pharmacy' ? 'bg-teal-100 text-teal-800' :
                  activeLocation.type === 'education' ? 'bg-blue-100 text-blue-800' :
                  activeLocation.type === 'landmark' ? 'bg-amber-100 text-amber-800' :
                  'bg-slate-100 text-slate-800'
                }`}>
                  {activeLocation.type}
                </span>
                
                <h3 id="map-location-title" className="text-lg font-sans font-medium text-gray-900 mb-2">
                  {activeLocation.name}
                </h3>
                
                <p id="map-location-desc" className="text-sm text-gray-600 leading-relaxed font-sans">
                  {activeLocation.description}
                </p>
                
                {activeLocation.id === 'kiwi' && (
                  <div className="mt-4 pt-4 border-t border-gray-200/60 text-xs font-sans text-teal-800 bg-teal-50/50 p-2.5 rounded">
                    <strong>📍 Location Tip:</strong> We are easily accessible on the main commercial stretch of Saktigarh, very close to Saktigarh Balika Vidyalaya.
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400 font-sans">
                <HelpCircle className="h-10 w-10 mx-auto mb-2 opacity-50" />
                <p>Click on any marker in the neighborhood map to explore our local community connections.</p>
              </div>
            )}
            
            <div className="mt-6 pt-4 border-t border-gray-200/60 flex items-center justify-between text-xs text-gray-500 font-sans">
              <span>Siliguri, West Bengal</span>
              <span className="font-semibold text-teal-600">Kiwi Care Zone</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
