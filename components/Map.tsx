"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { AgencyCategory, MythologyNode } from "@/lib/data";

/**
 * Custom SVG Icons for the Map
 */
const createCustomIcon = (category: AgencyCategory) => {
  const color = category === "Victim" ? "#4f46e5" : "#d97706"; 
  
  return L.divIcon({
    className: "custom-div-icon",
    html: `
      <div style="filter: drop-shadow(0px 2px 4px rgba(0,0,0,0.3));">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="${color}" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 21.32L10.59 19.91C5.58 14.91 2 11.66 2 7.72C2 4.44 4.56 1.88 7.84 1.88C9.69 1.88 11.46 2.74 12.62 4.1C13.78 2.74 15.55 1.88 17.4 1.88C20.68 1.88 23.24 4.44 23.24 7.72C23.24 11.66 19.66 14.91 14.65 19.92L13.24 21.32C12.91 21.65 12.37 21.65 12.04 21.32H12Z" stroke="white" stroke-width="1.5" />
          <circle cx="12.6" cy="7.5" r="3" fill="white" opacity="0.8"/>
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 28],
    popupAnchor: [0, -28],
  });
};

interface MapProps {
  activeCategory: AgencyCategory;
  nodes: MythologyNode[];
  onNodeClick: (node: MythologyNode) => void;
  onAnalyzeClick: (node: MythologyNode) => void;
}

export default function Map({ activeCategory, nodes, onNodeClick, onAnalyzeClick }: MapProps) {
  const filteredNodes = nodes.filter(node => node.category === activeCategory);
  const center: [number, number] = [38.0, 20.0];
  const zoom = 5;

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border-2 border-slate-800 shadow-xl">
      <style jsx global>{`
        .custom-div-icon {
          background: transparent !important;
          border: none !important;
        }
      `}</style>
      <MapContainer 
        center={center} 
        zoom={zoom} 
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap &copy; CARTO'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        
        {filteredNodes.map((node) => (
          <Marker 
            key={node.id} 
            position={node.coordinates}
            icon={createCustomIcon(node.category)}
            eventHandlers={{
              click: () => onNodeClick(node),
            }}
          >
            <Popup>
              <div className="p-1 text-center">
                <h3 className="font-serif font-bold text-lg text-slate-800">{node.title}</h3>
                <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Book {node.book}</p>
                <p className="text-[10px] font-sans text-slate-500 mb-3">{node.homerCitation}</p>
                <button 
                  className={`px-4 py-2 rounded text-white text-xs font-bold uppercase transition-all shadow-md active:scale-95 ${
                    node.category === 'Victim' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-amber-600 hover:bg-amber-700'
                  }`}
                  onClick={() => {
                    // This handles the desktop "nothing happens" concern by opening the modal
                    onAnalyzeClick(node);
                    
                    // Also maintain sidebar/mobile behavior
                    onNodeClick(node);
                    const panel = document.getElementById('analysis-panel');
                    if (panel && window.innerWidth < 1024) {
                      panel.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Analyze Perspective
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
