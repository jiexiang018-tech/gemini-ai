
import React, { useState, useRef, useCallback } from 'react';
import { PaperclipIcon, SendIcon, XIcon } from './Icons';

interface ChatInputProps {
  onSendMessage: (text: string, image: File | null) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [text, setText] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };
  
  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading || (!text.trim() && !imageFile)) return;

    onSendMessage(text.trim(), imageFile);
    setText('');
    removeImage();
    textareaRef.current?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit(event as any);
    }
  };

  const adjustTextareaHeight = useCallback(() => {
    if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, []);

  React.useEffect(() => {
    adjustTextareaHeight();
  }, [text, adjustTextareaHeight]);

  return (
    <form onSubmit={handleSubmit} className="w-full bg-background-light border border-gray-600 rounded-2xl p-2 flex flex-col transition-all duration-300 focus-within:ring-2 focus-within:ring-brand-primary">
        {imagePreview && (
            <div className="relative group p-2">
                <img src={imagePreview} alt="Image preview" className="max-h-40 rounded-lg object-contain" />
                <button type="button" onClick={removeImage} className="absolute top-3 right-3 bg-black/60 rounded-full p-1.5 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <XIcon className="w-4 h-4" />
                </button>
            </div>
        )}
      <div className="flex items-end w-full p-2">
        <button type="button" onClick={handleAttachClick} disabled={isLoading} className="p-2 text-gray-400 hover:text-brand-primary rounded-full transition-colors disabled:opacity-50 flex-shrink-0">
          <PaperclipIcon className="w-6 h-6" />
        </button>
        <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="メッセージを送信..."
          disabled={isLoading}
          rows={1}
          className="w-full mx-2 bg-transparent text-text-primary placeholder-gray-500 resize-none focus:outline-none max-h-48"
        />
        <button type="submit" disabled={isLoading || (!text.trim() && !imageFile)} className="p-2 bg-brand-primary text-white rounded-full transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed flex-shrink-0 hover:bg-brand-secondary">
          <SendIcon className="w-6 h-6" />
        </button>
      </div>
    </form>
  );
};
