
import React from 'react';

interface LetterDisplayProps {
  letter: string;
  name: string;
}

const LetterDisplay: React.FC<LetterDisplayProps> = ({ letter, name }) => {
  return (
    <div className="w-full bg-white rounded-2xl shadow-xl flex flex-col items-center justify-center p-8 sm:p-12 min-h-[300px]">
      <div 
        key={letter} 
        className="text-[150px] sm:text-[200px] font-bold text-teal-600 animate-[fade-in_0.5s_ease-in-out]"
        style={{lineHeight: 1}}
        >
        {letter}
      </div>
      <div 
        key={name}
        className="text-4xl sm:text-5xl text-slate-700 mt-4 animate-[fade-in-up_0.5s_ease-in-out]"
        >
        {name}
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default LetterDisplay;
