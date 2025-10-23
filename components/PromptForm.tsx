
import React, { useState } from 'react';
import type { GenerationParams } from '../types';
import { EMOTIONS, STYLES, MAX_PROMPT_LENGTH } from '../constants';
import { SparklesIcon } from './Icons';

interface PromptFormProps {
  isGenerating: boolean;
  onGenerate: (params: GenerationParams) => void;
}

export const PromptForm: React.FC<PromptFormProps> = ({ isGenerating, onGenerate }) => {
  const [prompt, setPrompt] = useState('');
  const [emotion, setEmotion] = useState(EMOTIONS[0]);
  const [style, setStyle] = useState(STYLES[0]);
  const [strength, setStrength] = useState(75);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim()) {
      onGenerate({ prompt, emotion, style, strength });
    }
  };

  const charCount = prompt.length;
  const charColor = charCount > MAX_PROMPT_LENGTH ? 'text-red-500' : 'text-light-subtle dark:text-dark-subtle';

  return (
    <div className="sticky top-24">
        <form onSubmit={handleSubmit} className="space-y-6 bg-light-card dark:bg-dark-card p-6 rounded-2xl border border-black/5 dark:border-white/5 shadow-lg shadow-black/5">
        <div>
            <label htmlFor="prompt" className="block text-sm font-medium mb-2">Your Vision</label>
            <div className="relative">
            <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A majestic cat astronaut discovering a new galaxy"
                rows={5}
                className="w-full p-3 pr-4 bg-light-bg dark:bg-dark-bg border border-black/10 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark outline-none transition-all"
                maxLength={MAX_PROMPT_LENGTH + 20} // Allow overtyping to show error
            />
            <span className={`absolute bottom-2 right-3 text-xs ${charColor}`}>
                {charCount}/{MAX_PROMPT_LENGTH}
            </span>
            </div>
        </div>

        <div>
            <label htmlFor="emotion" className="block text-sm font-medium mb-2">Emotion</label>
            <select
            id="emotion"
            value={emotion}
            onChange={(e) => setEmotion(e.target.value)}
            className="w-full p-3 bg-light-bg dark:bg-dark-bg border border-black/10 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark outline-none transition-all"
            >
            {EMOTIONS.map(e => <option key={e} value={e}>{e}</option>)}
            </select>
        </div>

        <div>
            <label htmlFor="style" className="block text-sm font-medium mb-2">Style</label>
            <select
            id="style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            className="w-full p-3 bg-light-bg dark:bg-dark-bg border border-black/10 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-primary-light dark:focus:ring-primary-dark outline-none transition-all"
            >
            {STYLES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
        </div>

        <div>
            <label htmlFor="strength" className="block text-sm font-medium mb-2">
            Creativity <span className="font-normal text-light-subtle dark:text-dark-subtle">({strength})</span>
            </label>
            <input
            id="strength"
            type="range"
            min="1"
            max="100"
            value={strength}
            onChange={(e) => setStrength(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-light-bg dark:bg-dark-bg rounded-lg appearance-none cursor-pointer accent-primary-light dark:accent-primary-dark"
            />
            <div className="flex justify-between text-xs text-light-subtle dark:text-dark-subtle mt-1">
                <span>Literal</span>
                <span>Abstract</span>
            </div>
        </div>

        <button
            type="submit"
            disabled={isGenerating || !prompt.trim() || charCount > MAX_PROMPT_LENGTH}
            className="w-full flex items-center justify-center gap-2 p-3 font-semibold text-white rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-gradient-to-r from-primary-light to-secondary dark:from-primary-dark dark:to-secondary hover:shadow-lg hover:shadow-secondary/30 disabled:hover:shadow-none"
        >
            {isGenerating ? (
            <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Dreaming...
            </>
            ) : (
            <>
                <SparklesIcon className="h-5 w-5" />
                Generate
            </>
            )}
        </button>
        </form>
    </div>
  );
};
