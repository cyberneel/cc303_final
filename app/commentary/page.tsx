import Link from "next/link";

/**
 * Project Commentary Page
 *
 * Summative reflection aligned to the final project rubric.
 */
export default function CommentaryPage() {
  return (
    <main className="min-h-screen bg-slate-50 font-serif">
      <header className="bg-slate-900 text-slate-100 px-8 py-6">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-tight">Academic Commentary</h1>
          <Link href="/" className="text-slate-400 hover:text-white transition-colors font-sans text-xs font-bold uppercase tracking-widest border border-slate-700 px-4 py-2 rounded-lg">
            Back to Map
          </Link>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-8 py-16">
        <div className="prose prose-slate prose-lg max-w-none">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 border-b-2 border-indigo-100 pb-4">Project Commentary</h2>

          <section className="mb-12">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4">1. Conception, Purpose, and Central Argument</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              This project began from a seminar question that kept returning in close reading: how does Homer make the same sea feel radically different from one episode to another? My central claim is that in the <em>Odyssey</em>, place is not neutral backdrop. It is reshaped by Odysseus&apos; agency, memory of war, obligations of return, and social relationships.
            </p>
            <p className="text-slate-700 leading-relaxed">
              The map is therefore designed as an argument, not as decoration. The Victim/Conqueror layer system makes interpretive contrast visible so that users can track how geography, ethics, and narrative perspective interact.
            </p>
          </section>

          <section className="mb-12">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4">2. Engagement with Mythology and Ancient Sources</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              The project is grounded in primary-text analysis with book-line references integrated into the interface (for example: Od. 1.1-10, 5.151-158, 9.39-43, 9.502-505, 10.19-27, 12.234-243). Quotations follow Emily Wilson&apos;s translation. Rather than using broad claims such as &ldquo;the Greeks believed...,&rdquo; each node develops a local argument from specific diction, scene structure, and narrative consequence.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Greek naming conventions are used consistently (Odysseus, Telemachos, Kalypso, Aiolos, Skylla) to keep cultural framing precise. Secondary synthesis from the <em>Oxford Classical Dictionary</em> supports context, but major claims are anchored in Homeric passages.
            </p>
          </section>

          <section className="mb-12">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4">3. Work Process and Incremental Development</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              I built this project incrementally across proposal, checkpoint, and final stages. The application keeps that history visible: Stage 1 (data model and citations), Stage 2 (map interaction), Stage 3 (evidence panel and thesis conclusion), and Stage 4 (expanded analytical modal with close-reading notes and discussion questions). This progression mirrors the course method of moving from observation to interpretation to argument.
            </p>
            <p className="text-slate-700 leading-relaxed">
              This is an individual project. I completed the source selection, literary analysis, writing, interface design, and implementation.
            </p>
          </section>

          <section className="mb-12">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4">4. Thoughtful Analysis: Final Revision Decisions</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              The final sweep moved the project beyond thematic labeling into argumentation at the line level. Each mapped location now includes an interpretive claim, close-reading notes, and a seminar-style question. This structure encourages the audience to evaluate claims rather than simply consume quotes.
            </p>
            <p className="text-slate-700 leading-relaxed">
              I also revised the final conclusion to avoid a rigid binary. The project now argues that Odysseus repeatedly shifts between constrained and dominant positions; those unstable transitions are central to the epic&apos;s complexity.
            </p>
          </section>

          <section className="mb-12">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4">5. Challenges and Future Development</h3>
            <p className="text-slate-700 leading-relaxed mb-6">
              The main technical challenge was integrating Leaflet in the Next.js App Router environment, since map rendering depends on browser APIs. I resolved this using dynamic import and client-only rendering while keeping evidence data strongly typed and reusable.
            </p>
            <p className="text-slate-700 leading-relaxed">
              The main interpretive challenge was balancing accessibility and complexity. Future development would expand to additional books (especially 11 and 23), include comparative ancient material beyond Homer, and add toggleable thematic overlays (xenia, nostos, kleos, divine justice) for cross-node comparison.
            </p>
          </section>

          <section className="mb-12">
            <h3 className="text-2xl font-bold text-indigo-900 mb-4">6. Works Cited</h3>
            <p className="text-slate-700 leading-relaxed mb-4">
              Homer. <em>The Odyssey</em>. Translated by Emily Wilson. W. W. Norton &amp; Company, 2018.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Hornblower, Simon, Antony Spawforth, and Esther Eidinow, eds. <em>The Oxford Classical Dictionary</em>. 4th ed. Oxford University Press.
            </p>
          </section>

          <div className="mt-16 pt-8 border-t border-slate-200">
            <p className="text-sm font-sans text-slate-400 italic">
              Final Project for CC 303 Intro to Classical Mythology. Spring 2026.
            </p>
          </div>
        </div>
      </article>
    </main>
  );
}
