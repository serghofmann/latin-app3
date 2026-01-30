
import React, { useState, useCallback, useMemo } from 'react';
import { VOCABULARY } from './constants';
import { PREGENERATED_EXERCISES } from './exercises';
import { AppState, Exercise } from './types';
import { generateExercise } from './services/geminiService';
import { ExerciseCard } from './components/ExerciseCard';
import { TheorySection } from './components/TheorySection';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.HOME);
  const [selectedTag, setSelectedTag] = useState<number>(1);
  const [exerciseIndex, setExerciseIndex] = useState<number>(0);
  const [currentExercise, setCurrentExercise] = useState<Exercise | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Get current pool of exercises for the selected tag
  const exercisePool = useMemo(() => {
    return PREGENERATED_EXERCISES[selectedTag] || [];
  }, [selectedTag]);

  const startExercises = (tag: number) => {
    setSelectedTag(tag);
    setExerciseIndex(0);
    setAppState(AppState.EXERCISING);
    
    const pool = PREGENERATED_EXERCISES[tag] || [];
    if (pool.length > 0) {
      setCurrentExercise(pool[0]);
    } else {
      // Fallback to AI if no pregenerated ones exist for this tag
      fetchAiExercise(tag);
    }
  };

  const fetchAiExercise = async (tag: number) => {
    setLoading(true);
    setError(null);
    try {
      const vocabSubset = VOCABULARY.filter(v => v.tag === tag);
      const exercise = await generateExercise(vocabSubset);
      setCurrentExercise(exercise);
    } catch (err) {
      setError("KI-Verbindung fehlgeschlagen. Versuche es mit einem anderen Tag.");
    } finally {
      setLoading(false);
    }
  };

  const handleNextExercise = () => {
    const nextIndex = (exerciseIndex + 1) % exercisePool.length;
    setExerciseIndex(nextIndex);
    
    if (exercisePool.length > 0) {
      setCurrentExercise(exercisePool[nextIndex]);
    } else {
      fetchAiExercise(selectedTag);
    }
  };

  const renderHome = () => (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
      <div className="text-center mb-12 sm:mb-16">
        <h1 className="roman-title text-5xl sm:text-6xl text-amber-900 mb-4 tracking-wider">LatinaMaster</h1>
        <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto px-4">
          Übe sofort ohne Wartezeit! Lerne Vokabeln und meistere das PPP für deine Kontrollarbeit.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="space-y-6">
          <h2 className="roman-title text-2xl text-amber-800 border-b-2 border-amber-100 pb-2 flex items-center">
            <i className="fa-solid fa-calendar-days mr-3"></i> Wähle den Übungstag
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {Array.from({ length: 12 }, (_, i) => i + 1).map(tag => (
              <button
                key={tag}
                onClick={() => startExercises(tag)}
                className={`p-4 rounded-xl font-bold transition-all shadow-sm flex flex-col items-center border-2 ${
                  selectedTag === tag 
                  ? "bg-amber-700 text-white border-amber-800 scale-105" 
                  : "bg-white text-amber-900 border-amber-100 hover:border-amber-300"
                }`}
              >
                <span className={`text-[10px] uppercase ${selectedTag === tag ? "text-amber-200" : "text-slate-400"}`}>Tag</span>
                <span className="text-2xl">{tag}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button 
              onClick={() => setAppState(AppState.LEARNING)}
              className="flex-1 bg-slate-800 text-white py-4 rounded-xl hover:bg-slate-900 transition-colors font-bold flex items-center justify-center gap-2 shadow-lg"
            >
              <i className="fa-solid fa-graduation-cap"></i>
              PPP Theorie
            </button>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-100">
          <h3 className="font-bold text-xl text-slate-800 mb-4 flex justify-between items-center">
            <span>Vokabeln von Tag {selectedTag}</span>
            <span className="text-sm bg-amber-100 text-amber-800 px-2 py-1 rounded">{VOCABULARY.filter(v => v.tag === selectedTag).length} Wörter</span>
          </h3>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
            {VOCABULARY.filter(v => v.tag === selectedTag).map((v, i) => (
              <div key={i} className="p-3 bg-slate-50 rounded-lg border border-slate-100 hover:border-amber-200 transition-colors">
                <div className="flex justify-between items-start">
                  <p className="font-bold text-amber-900">{v.latin}</p>
                  {v.ppp && <span className="text-[10px] bg-green-100 text-green-700 px-1 rounded font-mono">PPP: {v.ppp}</span>}
                </div>
                <p className="text-xs text-slate-400 font-mono mb-1">{v.forms}</p>
                <p className="text-sm text-slate-700">{v.meaning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#fdfaf3]">
      <header className="bg-amber-900 text-amber-50 p-4 shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => setAppState(AppState.HOME)} 
            className="roman-title text-xl sm:text-2xl flex items-center gap-2 group"
          >
            <i className="fa-solid fa-scroll group-hover:rotate-12 transition-transform"></i>
            LatinaMaster
          </button>
          <div className="flex gap-4">
             <button onClick={() => setAppState(AppState.LEARNING)} className="text-sm font-medium hover:text-white transition-colors">Theorie</button>
             <button onClick={() => setAppState(AppState.HOME)} className="text-sm font-medium hover:text-white transition-colors">Start</button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {appState === AppState.HOME && renderHome()}

        {appState === AppState.LEARNING && (
          <div className="max-w-5xl mx-auto py-8 sm:py-12 px-4">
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
          <div className="max-w-5xl mx-auto py-8 sm:py-12 px-4">
            <div className="flex justify-between items-center mb-8">
              <button 
                onClick={() => setAppState(AppState.HOME)}
                className="text-amber-700 hover:text-amber-900 font-bold flex items-center gap-2"
              >
                <i className="fa-solid fa-arrow-left"></i> Beenden
              </button>
              <div className="flex flex-col items-end">
                <div className="bg-amber-100 px-4 py-1 rounded-full text-amber-900 font-bold text-sm">
                  Tag {selectedTag}
                </div>
                {exercisePool.length > 0 && (
                  <div className="text-[10px] text-slate-400 mt-1 uppercase font-bold tracking-tighter">
                    Satz {exerciseIndex + 1} von {exercisePool.length}
                  </div>
                )}
              </div>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-24 space-y-4">
                <div className="w-16 h-16 border-4 border-amber-900 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-amber-900 font-bold animate-pulse italic">Generiere neuen Bonus-Satz...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-red-100 shadow-sm">
                <p className="text-red-500 font-bold mb-4">{error}</p>
                <button 
                  onClick={() => handleNextExercise()}
                  className="bg-amber-700 text-white px-6 py-2 rounded-full font-bold shadow-md"
                >
                  Weiter zum nächsten fertigen Satz
                </button>
              </div>
            ) : currentExercise && (
              <ExerciseCard 
                exercise={currentExercise} 
                onNext={handleNextExercise} 
              />
            )}
          </div>
        )}
      </main>

      <footer className="bg-slate-100 border-t border-slate-200 py-8 text-center text-slate-500 text-sm">
        <div className="max-w-6xl mx-auto px-4">
          <p className="font-bold text-slate-400 uppercase tracking-widest text-[10px] mb-2">Bene Eruditus</p>
          <p>&copy; 2024 LatinaMaster PPP Trainer - Dein Sohn schafft das! Optime!</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
