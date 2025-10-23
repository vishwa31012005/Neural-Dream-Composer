
import React, { useState, useEffect, useCallback } from 'react';
import type { GeneratedImage, GenerationParams } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import { generateImage } from './services/geminiService';
import { Header } from './components/Header';
import { PromptForm } from './components/PromptForm';
import { GenerationView } from './components/GenerationView';
import { ImageGallery } from './components/ImageGallery';
import { AlertTriangleIcon } from './components/Icons';

type Theme = 'light' | 'dark';

export default function App() {
  const [theme, setTheme] = useLocalStorage<Theme>('theme', 'dark');
  const [images, setImages] = useLocalStorage<GeneratedImage[]>('generated-images', []);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentGeneration, setCurrentGeneration] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleGenerate = async (params: GenerationParams) => {
    setIsGenerating(true);
    setCurrentGeneration(null);
    setError(null);

    try {
      const imageUrl = await generateImage(params);
      const newImage: GeneratedImage = {
        id: new Date().toISOString(),
        src: imageUrl,
        params,
        timestamp: Date.now(),
        isFavorite: false,
      };
      setImages(prevImages => [newImage, ...prevImages]);
      setCurrentGeneration(newImage);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleFavorite = useCallback((id: string) => {
    setImages(prev =>
      prev.map(img =>
        img.id === id ? { ...img, isFavorite: !img.isFavorite } : img
      )
    );
  }, [setImages]);

  const deleteImage = useCallback((id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
  }, [setImages]);

  return (
    <div className="min-h-screen font-sans">
      <Header theme={theme} setTheme={setTheme} />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 xl:col-span-3">
            <PromptForm onGenerate={handleGenerate} isGenerating={isGenerating} />
          </div>
          <div className="lg:col-span-8 xl:col-span-9">
            {error && (
              <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg flex items-start space-x-3">
                <AlertTriangleIcon className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                    <h3 className="font-semibold">Generation Failed</h3>
                    <p className="text-sm">{error}</p>
                </div>
              </div>
            )}
            <GenerationView isGenerating={isGenerating} generatedImage={currentGeneration} />
            <ImageGallery images={images} toggleFavorite={toggleFavorite} deleteImage={deleteImage} />
          </div>
        </div>
      </main>
    </div>
  );
}
