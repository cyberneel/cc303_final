"use client";

import { MythologyNode } from "@/lib/data";

interface AnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  node: MythologyNode | null;
}

export default function AnalysisModal({ isOpen, onClose, node }: AnalysisModalProps) {
  if (!isOpen || !node) return null;

  const categoryColor = node.category === 'Victim' ? 'text-indigo-700' : 'text-amber-700';
  const categoryBg = node.category === 'Victim' ? 'bg-indigo-50 border-indigo-100' : 'bg-amber-50 border-amber-100';
  const accentBorder = node.category === 'Victim' ? 'border-indigo-500' : 'border-amber-500';

  return (
    <div className="fixed inset-0 z-[11000] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-slate-200 flex flex-col transform animate-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className={`p-6 border-b flex justify-between items-start ${categoryBg}`}>
          <div>
            <span className={`inline-block px-3 py-1 text-xs font-bold tracking-wider uppercase rounded-full mb-2 bg-white border shadow-sm ${categoryColor}`}>
              {node.category} Perspective
            </span>
            <h2 className="text-3xl font-serif font-bold text-slate-800 leading-tight">
              {node.title}
            </h2>
            <p className="text-slate-600 font-serif italic mt-1">Homer, Odyssey Book {node.book}</p>
            <p className="text-xs font-sans text-slate-500 mt-2">{node.homerCitation}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-2 hover:bg-white/50 rounded-xl transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        {/* Content */}
        <div className="p-8 overflow-y-auto space-y-8">
          <section>
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-4 flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${node.category === 'Victim' ? 'bg-indigo-400' : 'bg-amber-400'}`}></span>
              Primary Source Evidence
            </h4>
            <blockquote className={`relative pl-8 py-4 border-l-4 ${accentBorder} bg-slate-50 rounded-r-lg`}>
              <span className="absolute left-2 top-0 text-6xl text-slate-200 font-serif leading-none select-none">“</span>
              <p className="text-xl font-serif italic text-slate-800 leading-relaxed relative z-10">
                {node.homerQuote}
              </p>
            </blockquote>
          </section>

          <section>
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Interpretive Claim</h4>
            <p className="text-lg text-slate-800 leading-relaxed font-serif">
              {node.interpretiveClaim}
            </p>
          </section>

          <section>
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Close Reading Detail</h4>
            <ul className="list-disc pl-6 space-y-3 text-slate-700 leading-relaxed">
              {node.closeReading.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">Academic Synthesis</h4>
            <div className="prose prose-slate max-w-none">
              <p className="text-lg text-slate-700 leading-relaxed font-serif">
                {node.secondaryAnalysis}
              </p>
            </div>
          </section>

          <section className="bg-slate-50 border border-slate-200 rounded-lg p-5">
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">Discussion Question</h4>
            <p className="text-slate-700 italic">{node.discussionQuestion}</p>
          </section>

          <section>
            <h4 className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-slate-400 mb-3">Themes</h4>
            <div className="flex flex-wrap gap-2">
              {node.thematicTags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-sans uppercase tracking-wide text-slate-600">
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <p className="text-[10px] font-sans uppercase tracking-widest text-slate-400 font-bold">
            Sources: Homer, Odyssey (Emily Wilson trans., book.line); Oxford Classical Dictionary
          </p>
          <button 
            onClick={onClose}
            className={`px-8 py-2.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-sm active:scale-95 text-white ${
              node.category === 'Victim' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-amber-600 hover:bg-amber-700'
            }`}
          >
            Close Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
