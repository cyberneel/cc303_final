"use client";

interface ConclusionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ConclusionModal({ isOpen, onClose }: ConclusionModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 p-8 transform animate-in slide-in-from-bottom-4 duration-300">
        <div className="flex justify-between items-start mb-6 border-b border-slate-100 pb-4">
          <h2 className="text-3xl font-serif font-bold text-slate-800 tracking-tight">Project Thesis: Final Conclusion</h2>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        
        <div className="prose prose-slate max-w-none space-y-4">
          <p className="text-lg leading-relaxed text-slate-700 italic border-l-4 border-indigo-500 pl-4 py-1">
            &quot;The mythological landscape in Homer&apos;s Odyssey is not static; it shifts with Odysseus&apos; changing agency, obligations, and failures.&quot;
          </p>
          
          <p className="text-slate-800 leading-relaxed">
            Mapping Victim and Conqueror nodes shows that the poem&apos;s geography is ethical as well as spatial. At Ogygia (<strong>Od. 5.151-158</strong>), the island looks safe but blocks nostos by suspending civic identity. At Skylla/Charybdis (<strong>Od. 12.234-243</strong>), leadership becomes management of necessary loss, not heroic triumph.
          </p>

          <p className="text-slate-800 leading-relaxed">
            In Conqueror spaces, Odysseus demonstrates genuine tactical brilliance but also strategic self-harm. At Ismarus (<strong>Od. 9.39-43</strong>), wartime plunder logic disrupts the return. At the Cyclopes (<strong>Od. 9.502-505</strong>), metis succeeds locally but the boast converts escape into long-range punishment.
          </p>

          <p className="text-slate-800 leading-relaxed">
            The project&apos;s final claim is therefore not that Odysseus is either victim or conqueror, but that Homer repeatedly forces him into unstable transitions between those states. The map interface visualizes that instability to support close reading, not to replace it.
          </p>

          <div className="bg-slate-50 p-6 rounded-lg border border-slate-200 mt-8">
            <h4 className="font-serif font-bold text-slate-900 mb-2 italic">Reflective Outcome</h4>
            <p className="text-sm text-slate-600 italic leading-relaxed">
              This digital project argues that the Odyssey&apos;s voyage can be read as a sequence of social and moral negotiations, where place is continuously re-authored by narrative voice, memory of war, and the pressures of return.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-800 text-white rounded-lg font-bold hover:bg-slate-700 transition-all hover:shadow-lg active:scale-95"
          >
            Return to Map
          </button>
        </div>
      </div>
    </div>
  );
}
