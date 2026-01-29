
import React from 'react';

export const TheorySection: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-lg border border-slate-200">
      <h2 className="roman-title text-3xl text-amber-900 mb-6 flex items-center">
        <i className="fa-solid fa-book-open mr-4"></i>
        Das PPP: Partizip Perfekt Passiv
      </h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        <section>
          <h3 className="font-bold text-xl text-slate-800 mb-3 border-b pb-1">1. Was ist das PPP?</h3>
          <p className="text-slate-600 mb-4">
            Das PPP ist ein "verbundenes Partizip". Es verhält sich wie ein Adjektiv der a/o-Deklination (wie <i>magnus, -a, -um</i>).
          </p>
          <ul className="list-disc ml-5 space-y-2 text-slate-600">
            <li><strong>Bedeutung:</strong> Passiv und Vorzeitig ("einer, der ... worden ist").</li>
            <li><strong>Beispiel:</strong> <i>Urbs condita</i> = Die gegründete Stadt (Die Stadt, die gegründet worden ist).</li>
          </ul>
        </section>

        <section>
          <h3 className="font-bold text-xl text-slate-800 mb-3 border-b pb-1">2. Wie wird es gebildet?</h3>
          <p className="text-slate-600 mb-4">
            Es wird meist vom 4. Stammform-Teil abgeleitet und endet auf <strong>-tus</strong>, <strong>-ta</strong>, oder <strong>-tum</strong>.
          </p>
          <div className="bg-amber-50 p-3 rounded font-mono text-sm">
            vincere → vici → <b>victus</b><br/>
            monere → monui → <b>monitus</b><br/>
            audire → audivi → <b>auditus</b>
          </div>
        </section>
      </div>

      <div className="mt-8 bg-amber-900 text-white p-6 rounded-lg">
        <h3 className="font-bold text-xl mb-3 flex items-center">
          <i className="fa-solid fa-star text-yellow-400 mr-2"></i> Profi-Tipp: Das Perfekt Passiv
        </h3>
        <p>
          Wenn ein PPP mit einer Form von <i>esse</i> (sum, es, est...) steht, bilden sie zusammen das <b>Perfekt Passiv</b>!
        </p>
        <p className="italic mt-2">Beispiel: "Urbs condita est." = Die Stadt ist gegründet worden.</p>
      </div>
    </div>
  );
};
