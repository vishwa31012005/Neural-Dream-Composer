import React, { useEffect, useState } from 'react';
import type { GeneratedImage } from '../types';
// Fix: Import SparklesIcon to resolve 'Cannot find name' error.
import { SparklesIcon } from './Icons';

interface GenerationViewProps {
  isGenerating: boolean;
  generatedImage: GeneratedImage | null;
}

const GenerationSkeleton: React.FC = () => (
    <div className="aspect-square w-full bg-light-card dark:bg-dark-card rounded-2xl p-4 animate-pulse-fast">
        <div className="w-full h-full bg-light-bg dark:bg-gray-700 rounded-lg"></div>
    </div>
);

const ProgressBar: React.FC = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        setProgress(0);
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 95) {
                    clearInterval(interval);
                    return prev;
                }
                return prev + Math.random() * 5;
            });
        }, 300);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full bg-light-bg dark:bg-dark-bg rounded-full h-2.5">
            <div className="bg-gradient-to-r from-primary-light to-secondary dark:from-primary-dark dark:to-secondary h-2.5 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
    );
};

export const GenerationView: React.FC<GenerationViewProps> = ({ isGenerating, generatedImage }) => {
  if (!isGenerating && !generatedImage) {
    return (
        <div className="aspect-square w-full flex flex-col items-center justify-center bg-light-card dark:bg-dark-card rounded-2xl border-2 border-dashed border-black/10 dark:border-white/10 p-8 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center gradient-bg mb-4">
                <SparklesIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold">Your canvas awaits</h3>
            <p className="text-light-subtle dark:text-dark-subtle mt-1">Fill out the form to generate your first masterpiece.</p>
        </div>
    );
  }
  
  if (isGenerating) {
    return (
        <div className="mb-8">
            <div className="aspect-square w-full flex flex-col items-center justify-center bg-light-card dark:bg-dark-card rounded-2xl p-8">
                <GenerationSkeleton />
                <div className="w-full max-w-sm mt-6 text-center">
                    <h3 className="text-lg font-semibold mb-2">Weaving pixels...</h3>
                    <ProgressBar />
                </div>
            </div>
        </div>
    );
  }

  if (generatedImage) {
    return (
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 gradient-text">Latest Creation</h2>
        <div className="aspect-square w-full overflow-hidden rounded-2xl shadow-2xl shadow-black/10">
            <img 
                src={generatedImage.src} 
                alt={generatedImage.params.prompt}
                className="w-full h-full object-cover"
            />
        </div>
      </div>
    );
  }

  return null;
};
