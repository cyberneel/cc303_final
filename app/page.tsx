"use client";

import { useState } from "react";
import Link from "next/link";
import { AgencyCategory, mythologyData, MythologyNode } from "@/lib/data";
import MapWrapper from "@/components/MapWrapper";
import InfoPanel from "@/components/InfoPanel";
import ConclusionModal from "@/components/ConclusionModal";
import AnalysisModal from "@/components/AnalysisModal";
import Stage1View from "@/components/Stage1View";

/**
 * Main UI Dashboard: Mapping the Mind of Odysseus
 * 
 * Supports Stage Gating (Stages 1-4) via NEXT_PUBLIC_APP_STAGE environment variable.
 */
export default function Dashboard() {
  // Current Build Stage (Default to 4 if not set)
  const currentStage = parseInt(process.env.NEXT_PUBLIC_APP_STAGE || "4");

  const [activeCategory, setActiveCategory] = useState<AgencyCategory>("Victim");
  const [selectedNode, setSelectedNode] = useState<MythologyNode | null>(null);
  const [nodeToAnalyze, setNodeToAnalyze] = useState<MythologyNode | null>(null);
  const [isConclusionOpen, setIsConclusionOpen] = useState(false);

  return (
    <main className="flex flex-col min-h-screen bg-slate-50 font-serif">
      {/* Header */}
      <header className="bg-slate-900 text-slate-100 shadow-lg px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Mapping the Mind of Odysseus</h1>
              <p className="text-slate-400 text-sm mt-1 uppercase tracking-widest font-sans font-semibold">
                CC 303: Intro to Classical Mythology
              </p>
            </div>
            {currentStage < 4 && (
              <span className="px-3 py-1 bg-amber-500 text-black font-sans text-xs font-bold rounded-full uppercase tracking-tighter self-start mt-1">
                Stage {currentStage} Preview
              </span>
            )}
          </div>

          <nav className="flex items-center gap-6 font-sans text-sm font-bold uppercase tracking-wider">
            <Link href="/" className="text-white border-b-2 border-indigo-400 pb-1">Dashboard</Link>
            <Link href="/commentary" className="text-slate-400 hover:text-white transition-colors pb-1">Commentary</Link>
          </nav>
        </div>
      </header>

      {/* Control Bar (Stages 2+) */}
      {currentStage >= 2 && (
        <div className="bg-white border-b border-slate-200 px-8 py-4 sticky top-0 z-[1000] shadow-sm">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => { setActiveCategory("Victim"); setSelectedNode(null); }}
                className={`px-6 py-2 rounded-lg text-sm font-bold tracking-wide font-sans transition-all duration-300 ${activeCategory === "Victim"
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-100 scale-105"
                  : "text-slate-600 hover:bg-slate-200"
                  }`}
              >
                Victim Layer
              </button>
              <button
                onClick={() => { setActiveCategory("Conqueror"); setSelectedNode(null); }}
                className={`px-6 py-2 rounded-lg text-sm font-bold tracking-wide font-sans transition-all duration-300 ${activeCategory === "Conqueror"
                  ? "bg-amber-600 text-white shadow-md shadow-amber-100 scale-105"
                  : "text-slate-600 hover:bg-slate-200"
                  }`}
              >
                Conqueror Layer
              </button>
            </div>

            {currentStage >= 3 && (
              <button
                onClick={() => setIsConclusionOpen(true)}
                className="group flex items-center gap-2 px-6 py-2 bg-slate-800 text-slate-100 rounded-lg text-sm font-bold tracking-wide font-sans hover:bg-slate-700 transition-all active:scale-95"
              >
                <span>Read Final Conclusion</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <section className="flex-grow max-w-7xl mx-auto w-full p-6 md:p-8">
        {currentStage === 1 ? (
          <Stage1View />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Map Container (Stages 2+) */}
            <div className={`w-full ${currentStage >= 3 ? 'lg:w-2/3' : 'w-full'} h-[500px] lg:h-[700px]`}>
              <MapWrapper
                activeCategory={activeCategory}
                nodes={mythologyData}
                onNodeClick={(node) => setSelectedNode(node)}
                onAnalyzeClick={(node) => currentStage >= 4 && setNodeToAnalyze(node)}
              />
            </div>

            {/* Sidebar Info Panel (Stages 3+) */}
            {currentStage >= 3 && (
              <aside id="analysis-panel" className="w-full lg:w-1/3 min-h-[400px]">
                <InfoPanel selectedNode={selectedNode} activeCategory={activeCategory} />
              </aside>
            )}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 p-8 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8 text-slate-500">
          <div className="max-w-md">
            <h4 className="font-bold text-slate-900 mb-2 font-sans text-xs uppercase tracking-widest">Academic Methodology</h4>
            <p className="text-sm italic leading-relaxed">
              This project uses close reading of Homer&apos;s Odyssey (Emily Wilson translation) with book-line citations (Books 1, 5, 9, 10, 12), plus secondary synthesis informed by the Oxford Classical Dictionary.
            </p>
          </div>
          <div className="text-left md:text-right">
            <h4 className="font-bold text-slate-900 mb-2 font-sans text-xs uppercase tracking-widest">Classical Mythology</h4>
            <p className="text-sm font-sans font-medium">Final Project Submission | Spring 2026</p>
          </div>
        </div>
      </footer>

      {/* Modals (Conditional by Stage) */}
      {currentStage >= 3 && <ConclusionModal isOpen={isConclusionOpen} onClose={() => setIsConclusionOpen(false)} />}
      {currentStage >= 4 && (
        <AnalysisModal
          isOpen={!!nodeToAnalyze}
          node={nodeToAnalyze}
          onClose={() => setNodeToAnalyze(null)}
        />
      )}
    </main>
  );
}
