
import React, { useState } from 'react';
import { Exercise } from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
  onNext: () => void;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onNext }) => {
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="parchment p-8 rounded-lg max-w-2xl mx-auto border-2 border-amber-200">
      <div className="mb-8">
        <h3 className="roman-title text-2xl text-amber-900 mb-4 border-b-2 border-amber-100 pb-2">
          Lateinischer Satz
        </h3>
        <p className="roman-text text-3xl font-bold text-slate-800 leading-relaxed italic">
          "{exercise.latinSentence}"
        </p>
        <p className="text-amber-700 mt-4 font-medium italic">
          <i className="fa-solid fa-magnifying-glass mr-2"></i>
          Finde das PPP im Satz!
        </p>
      </div>

      {!showSolution ? (
        <button
          onClick={() => setShowSolution(true)}
          className="w-full bg-amber-700 hover:bg-amber-800 text-white font-bold py-3 px-6 rounded-full transition-all flex items-center justify-center shadow-lg"
        >
          Lösung anzeigen
        </button>
      ) : (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-green-50 border-l-4 border-green-500 p-4">
            <h4 className="font-bold text-green-800">Übersetzung:</h4>
            <p className="text-green-700 italic">"{exercise.germanTranslation}"</p>
          </div>

          <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
            <h4 className="font-bold text-blue-800">Das PPP:</h4>
            <p className="text-blue-900 font-bold text-xl uppercase tracking-widest">{exercise.pppWord}</p>
          </div>

          <div className="bg-white border border-amber-100 p-4 rounded shadow-sm">
            <h4 className="font-bold text-amber-900 flex items-center mb-2">
              <i className="fa-solid fa-graduation-cap mr-2"></i> Theorie & Erklärung:
            </h4>
            <p className="text-slate-700 text-sm leading-relaxed">
              {exercise.explanation}
            </p>
          </div>

          <button
            onClick={() => {
              setShowSolution(false);
              onNext();
            }}
            className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 px-6 rounded-full transition-all flex items-center justify-center shadow-lg"
          >
            Nächster Satz <i className="fa-solid fa-arrow-right ml-2"></i>
          </button>
        </div>
      )}
    </div>
  );
};
