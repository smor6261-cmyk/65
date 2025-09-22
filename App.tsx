
import React, { useState, useCallback } from 'react';
import { ARABIC_LETTERS } from './constants';
import type { ArabicLetter } from './types';
import LetterButton from './components/LetterButton';
import LetterDisplay from './components/LetterDisplay';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState<ArabicLetter>(ARABIC_LETTERS[0]);

  const handleLetterSelect = useCallback((letter: ArabicLetter) => {
    setSelectedLetter(letter);
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-teal-700">الحروف العربية التفاعلية</h1>
          <p className="text-lg text-slate-600 mt-2">انقر على حرف لعرضه</p>
        </header>

        <main className="flex flex-col items-center">
          <LetterDisplay letter={selectedLetter.letter} name={selectedLetter.name} />

          <div className="w-full bg-white p-6 rounded-2xl shadow-md mt-8">
            <div className="grid grid-cols-4 sm:grid-cols-7 gap-3 sm:gap-4">
              {ARABIC_LETTERS.map((letterInfo) => (
                <LetterButton
                  key={letterInfo.letter}
                  letterInfo={letterInfo}
                  isActive={selectedLetter.letter === letterInfo.letter}
                  onClick={handleLetterSelect}
                />
              ))}
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default App;
