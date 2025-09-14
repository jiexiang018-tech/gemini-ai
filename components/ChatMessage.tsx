
import React from 'react';
import type { Message } from '../types';
import { UserIcon, SparklesIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

const LoadingIndicator: React.FC = () => (
    <div className="flex items-center justify-center space-x-2">
        <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-brand-primary rounded-full animate-bounce"></div>
    </div>
);

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLoading = false }) => {
  const isUser = message.sender === 'user';
  
  const wrapperClasses = `flex items-start gap-4 my-6 animate-fade-in`;
  const bubbleClasses = `max-w-xl p-4 rounded-2xl break-words`;

  if (isUser) {
    return (
      <div className={`${wrapperClasses} flex-row-reverse`}>
        <div className="w-10 h-10 rounded-full bg-brand-secondary flex-shrink-0 flex items-center justify-center text-white">
          <UserIcon className="w-6 h-6" />
        </div>
        <div className={`${bubbleClasses} bg-brand-primary text-white rounded-br-lg`}>
          {message.imageUrl && <img src={message.imageUrl} alt="User upload" className="rounded-lg mb-2 max-h-64" />}
          {message.text && <p className="whitespace-pre-wrap">{message.text}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className={wrapperClasses}>
      <div className="w-10 h-10 rounded-full bg-gray-700 flex-shrink-0 flex items-center justify-center text-brand-primary">
        <SparklesIcon className="w-6 h-6" />
      </div>
      <div className={`${bubbleClasses} bg-background-light text-text-secondary rounded-bl-lg`}>
        {isLoading ? <LoadingIndicator /> : <p className="whitespace-pre-wrap">{message.text}</p>}
      </div>
    </div>
  );
};
