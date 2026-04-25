"use client";

import { mythologyData } from "@/lib/data";

/**
 * Stage 1 View: Pure Data & Architecture
 * Showcases the project's data structure before map implementation.
 */
export default function Stage1View() {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-8">
      <h2 className="text-2xl font-bold mb-6 text-slate-900 border-b pb-4">Stage 1: Raw Data Objects (Architecture Only)</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mythologyData.map(node => (
          <div key={node.id} className="p-4 bg-slate-50 rounded-lg border border-slate-100">
            <h3 className="font-bold text-lg">{node.title}</h3>
            <p className="text-xs uppercase text-slate-500 font-sans tracking-widest mb-3">Book {node.book} | {node.category}</p>
            <p className="text-[10px] font-sans uppercase tracking-wide text-slate-400 mb-2">{node.homerCitation}</p>
            <blockquote className="italic text-sm text-slate-700 border-l-2 pl-3 mb-3">&quot;{node.homerQuote}&quot;</blockquote>
            <p className="text-xs text-slate-800 leading-relaxed font-semibold mb-2">{node.interpretiveClaim}</p>
            <p className="text-xs text-slate-600 leading-relaxed mb-2">{node.secondaryAnalysis}</p>
            <div className="flex flex-wrap gap-1 mt-2">
              {node.thematicTags.map((tag) => (
                <span key={tag} className="px-2 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-sans uppercase tracking-wide text-slate-500">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-4 bg-indigo-50 border border-indigo-100 rounded-lg text-sm text-indigo-800 italic">
        <strong>Dev Note:</strong> Stage 1 foregrounds the text model and citation architecture before interface interactions are enabled.
      </div>
    </div>
  );
}
