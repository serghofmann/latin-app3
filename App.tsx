
import React, { useState, useEffect, useCallback } from 'react';
import { VOCABULARY } from './constants';
import { AppState, Exercise, VocabularyEntry } from './types';
import { generateExercise } from './services/geminiService';
import { ExerciseCard } from './components/ExerciseCard';
import { TheorySection } from './components/TheorySection';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.HOME);
  const [selectedTag, setSelectedTag] = useState<number>(1);
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const startExercises = async (tag: number) => {
    setSelectedTag(tag);
    setAppState(AppState.EXERCISING);
    await fetchNextExercise(tag);
  };

  const fetchNextExercise = useCallback(async (tag: number) => {
    setLoading(true);
    setError(null);
    try {
      const vocabSubset = VOCABULARY.filter(v => v.tag === tag);
      // Also add some random words from other days to make it more realistic
      const randomOthers = VOCABULARY.filter(v => v.tag !== tag)
        .sort(() => 0.5 - Math.random())
        .slice(0, 5);
      
      const mixedVocab = [...vocabSubset, ...randomOthers];
      const exercise = await generateExercise(mixedVocab);
      setCurrentExercise(exercise);
    } catch (err) {
      setError("Ups! Etwas ist schiefgelaufen. Bitte versuche es noch einmal.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const renderHome = () => (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="roman-title text-6xl text-amber-900 mb-4 tracking-wider">LatinaMaster</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Die ultimative Übungs-App für deine Latein-Kontrollarbeit. Lerne Vokabeln und meistere das PPP!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-start">
        <div className="space-y-6">
          <h2 className="roman-title text-2xl text-amber-800 border-b-2 border-amber-100 pb-2">
            Wähle einen Übungstag
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {Array.from({ length: 12 }, (_, i) => i + 1).map(tag => (
              <button
                key={tag}
                onClick={() => startExercises(tag)}
                className="bg-white hover:bg-amber-700 hover:text-white text-amber-900 border-2 border-amber-100 p-4 rounded-lg font-bold transition-all shadow-sm flex flex-col items-center"
              >
                <span className="text-xs uppercase text-slate-400">Tag</span>
                <span className="text-xl">{tag}</span>
              </button>
            ))}
          </div>
          <button 
            onClick={() => setAppState(AppState.LEARNING)}
            className="w-full mt-4 bg-slate-800 text-white py-4 rounded-xl hover:bg-slate-900 transition-colors font-bold flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-graduation-cap"></i>
            Theorie wiederholen
          </button>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <h3 className="font-bold text-xl text-slate-800 mb-4">Vorschau Vokabeln (Tag {selectedTag})</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
            {VOCABULARY.filter(v => v.tag === selectedTag).map((v, i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-100">
                <p className="font-bold text-amber-900">{v.latin} <span className="text-slate-400 font-normal text-xs">{v.forms}</span></p>
                <p className="text-sm text-slate-600">{v.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-amber-900 text-amber-50 p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => setAppState(AppState.HOME)} 
            className="roman-title text-2xl flex items-center gap-2"
          >
            <i className="fa-solid fa-scroll"></i>
            LatinaMaster
          </button>
          <nav className="hidden sm:flex gap-6">
            <button onClick={() => setAppState(AppState.HOME)} className="hover:text-white">Start</button>
            <button onClick={() => setAppState(AppState.LEARNING)} className="hover:text-white">PPP Theorie</button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {appState === AppState.HOME && renderHome()}

        {appState === AppState.LEARNING && (
          <div className="max-w-5xl mx-auto py-12 px-4">
            <button 
              onClick={() => setAppState(AppState.HOME)}
              className="mb-8 text-amber-700 hover:text-amber-900 font-bold flex items-center gap-2"
            >
              <i className="fa-solid fa-arrow-left"></i> Zurück zur Übersicht
            </button>
            <TheorySection />
          </div>
        )}

        {appState === AppState.EXERCISING && (
          <div className="max-w-5xl mx-auto py-12 px-4">
            <div className="flex justify-between items-center mb-8">
              <button 
                onClick={() => setAppState(AppState.HOME)}
                className="text-amber-700 hover:text-amber-900 font-bold flex items-center gap-2"
              >
                <i className="fa-solid fa-arrow-left"></i> Beenden
              </button>
              <div className="bg-amber-100 px-4 py-2 rounded-full text-amber-900 font-bold">
                Übungstag {selectedTag}
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 space-y-4">
                <div className="w-16 h-16 border-4 border-amber-900 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-amber-900 font-bold animate-pulse italic">Ein römischer Schreiber erstellt deinen Satz...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-500 font-bold mb-4">{error}</p>
                <button 
                  onClick={() => fetchNextExercise(selectedTag)}
                  className="bg-amber-700 text-white px-6 py-2 rounded-full font-bold"
                >
                  Erneut versuchen
                </button>
              </div>
            ) : currentExercise && (
              <ExerciseCard 
                exercise={currentExercise} 
                onNext={() => fetchNextExercise(selectedTag)} 
              />
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 border-t border-slate-200 py-6 text-center text-slate-500 text-sm">
        <p>&copy; 2024 LatinaMaster PPP Trainer - Viel Erfolg bei der Kontrollarbeit!</p>
      </footer>
    </div>
  );
};

export default App;
