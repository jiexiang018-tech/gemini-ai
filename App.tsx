
import React, { useState, useEffect, useRef } from 'react';
import type { Message } from './types';
import { runMultiModalQuery } from './services/geminiService';
import { ChatInput } from './components/ChatInput';
import { ChatMessage } from './components/ChatMessage';
import { Header } from './components/Header';
import { WelcomeScreen } from './components/WelcomeScreen';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string, image: File | null) => {
    if (!text && !image) return;
    
    setIsLoading(true);

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      imageUrl: image ? URL.createObjectURL(image) : undefined,
    };
    setMessages(prev => [...prev, userMessage]);

    try {
      const aiResponseText = await runMultiModalQuery(text, image);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiResponseText,
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: '申し訳ありません、エラーが発生しました。もう一度お試しください。',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background-dark text-text-primary font-sans">
      <Header />
      <main className="flex-1 overflow-y-auto p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 ? (
             <WelcomeScreen />
          ) : (
            messages.map(msg => <ChatMessage key={msg.id} message={msg} />)
          )}
          {isLoading && <ChatMessage message={{ id: 'loading', sender: 'ai', text: '思考中...' }} isLoading={true} />}
          <div ref={chatEndRef} />
        </div>
      </main>
      <div className="sticky bottom-0 bg-background-dark/80 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto p-4 md:p-6">
          <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
};

export default App;
