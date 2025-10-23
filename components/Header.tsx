
import React from 'react';
import { SunIcon, MoonIcon, SparklesIcon } from './Icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  setTheme: React.Dispatch<React.SetStateAction<'light' | 'dark'>>;
}

export const Header: React.FC<HeaderProps> = ({ theme, setTheme }) => {
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <header className="sticky top-0 z-50 bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-lg border-b border-black/5 dark:border-white/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
             <div className="w-8 h-8 rounded-full flex items-center justify-center gradient-bg">
                <SparklesIcon className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold gradient-text">
              Neural Dream Composer
            </h1>
          </div>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-light-subtle dark:text-dark-subtle hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <MoonIcon className="h-5 w-5" /> : <SunIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  );
};
