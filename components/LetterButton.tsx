
import React from 'react';
import type { ArabicLetter } from '../types';

interface LetterButtonProps {
  letterInfo: ArabicLetter;
  isActive: boolean;
  onClick: (letter: ArabicLetter) => void;
}

const LetterButton: React.FC<LetterButtonProps> = ({ letterInfo, isActive, onClick }) => {
  const baseClasses = "flex items-center justify-center p-2 text-3xl font-bold rounded-lg transition-all duration-200 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500";
  const activeClasses = "bg-teal-600 text-white shadow-lg scale-105";
  const inactiveClasses = "bg-slate-200 text-slate-700 hover:bg-teal-200 hover:text-teal-800 hover:scale-105";

  return (
    <button
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
      onClick={() => onClick(letterInfo)}
      aria-pressed={isActive}
      aria-label={`حرف ${letterInfo.name}`}
    >
      {letterInfo.letter}
    </button>
  );
};

export default LetterButton;
