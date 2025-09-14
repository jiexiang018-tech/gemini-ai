
import React from 'react';
import { SparklesIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 bg-background-light/80 backdrop-blur-sm border-b border-gray-700 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          <div className="flex items-center space-x-2">
             <SparklesIcon className="w-8 h-8 text-brand-primary" />
             <h1 className="text-xl font-bold text-text-primary">
                Gemini マルチモーダルチャット
             </h1>
          </div>
        </div>
      </div>
    </header>
  );
};
