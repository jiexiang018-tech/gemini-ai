
import React from 'react';
import { SparklesIcon } from './Icons';

export const WelcomeScreen: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary animate-fade-in">
            <SparklesIcon className="w-24 h-24 text-brand-primary mb-6" />
            <h1 className="text-4xl font-bold text-text-primary mb-2">
                Geminiへようこそ
            </h1>
            <p className="max-w-md">
                テキストと画像を組み合わせたマルチモーダルAIチャットです。
                下の入力ボックスから会話を始めましょう。
            </p>
        </div>
    );
};
