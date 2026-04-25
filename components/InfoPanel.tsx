"use client";

import { MythologyNode } from "@/lib/data";

interface InfoPanelProps {
  selectedNode: MythologyNode | null;
  activeCategory: string;
}

export default function InfoPanel({ selectedNode, activeCategory }: InfoPanelProps) {
  if (!selectedNode) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 text-center bg-slate-50 border border-slate-200 rounded-lg">
        <div className="w-16 h-16 mb-4 rounded-full bg-slate-200 flex items-center justify-center">
          <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <h3 className="text-xl font-serif font-semibold text-slate-700 mb-2">Select a Location</h3>
        <p className="text-slate-500 italic">Click a marker on the map to explore the landscape of the {activeCategory}.</p>
      </div>
    );
  }

  const categoryColor = selectedNode.category === 'Victim' ? 'text-indigo-700' : 'text-amber-700';
  const categoryBg = selectedNode.category === 'Victim' ? 'bg-indigo-50 border-indigo-100' : 'bg-amber-50 border-amber-100';

  return (
    <div className={`h-full flex flex-col p-6 overflow-y-auto rounded-lg border shadow-sm transition-all duration-300 ${categoryBg}`}>
      <div className="mb-6">
        <span className={`inline-block px-3 py-1 text-xs font-bold tracking-wider uppercase rounded-full mb-3 ${categoryColor} bg-white border`}>
          {selectedNode.category} Node
        </span>
        <h2 className="text-3xl font-serif font-bold text-slate-800 leading-tight">
          {selectedNode.title}
        </h2>
        <p className="text-slate-600 font-medium italic mt-1">Book {selectedNode.book}</p>
        <p className="text-xs font-sans text-slate-500 mt-2">{selectedNode.homerCitation}</p>
      </div>

      <div className="space-y-6">
        <section>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Primary Source (Homer)</h4>
          <blockquote className="relative pl-6 py-2 border-l-4 border-slate-300">
            <span className="absolute left-0 top-0 text-4xl text-slate-200 font-serif leading-none -translate-x-2 translate-y-2">“</span>
            <p className="text-lg font-serif italic text-slate-700 leading-relaxed">
              {selectedNode.homerQuote}
            </p>
          </blockquote>
        </section>

        <section>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Interpretive Claim</h4>
          <p className="text-slate-800 leading-relaxed font-semibold">
            {selectedNode.interpretiveClaim}
          </p>
        </section>

        <section>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Close Reading Notes</h4>
          <ul className="list-disc pl-5 space-y-2 text-slate-800 leading-relaxed">
            {selectedNode.closeReading.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        <section>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Themes</h4>
          <div className="flex flex-wrap gap-2">
            {selectedNode.thematicTags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 bg-white border border-slate-200 rounded-full text-xs font-sans uppercase tracking-wide text-slate-600">
                {tag}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Academic Synthesis</h4>
          <p className="text-slate-800 leading-relaxed">
            {selectedNode.secondaryAnalysis}
          </p>
        </section>

        <section className="bg-white/80 border border-slate-200 rounded-lg p-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Seminar Question</h4>
          <p className="text-sm text-slate-700 italic">{selectedNode.discussionQuestion}</p>
        </section>

        <div className="pt-4 mt-auto">
          <p className="text-[10px] uppercase tracking-tighter text-slate-400 font-semibold">Sources: Homer, Odyssey (Emily Wilson trans., book.line); Oxford Classical Dictionary (4th Ed.)</p>
        </div>
      </div>
    </div>
  );
}
