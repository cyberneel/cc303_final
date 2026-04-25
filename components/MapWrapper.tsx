"use client";

import dynamic from "next/dynamic";
import { AgencyCategory, MythologyNode } from "@/lib/data";

const Map = dynamic(() => import("./Map"), { 
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-slate-100 rounded-lg animate-pulse">
      <p className="text-slate-500 font-serif italic text-lg">Initializing Mediterranean Map...</p>
    </div>
  )
});

interface MapWrapperProps {
  activeCategory: AgencyCategory;
  nodes: MythologyNode[];
  onNodeClick: (node: MythologyNode) => void;
  onAnalyzeClick: (node: MythologyNode) => void;
}

export default function MapWrapper(props: MapWrapperProps) {
  return <Map {...props} />;
}
