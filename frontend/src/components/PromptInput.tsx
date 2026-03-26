'use client';

import { useState } from 'react';
import { Paperclip, Mic, ChevronDown, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading?: boolean;
  placeholder?: string;
}

export function PromptInput({ 
  value, 
  onChange, 
  onSubmit, 
  isLoading = false,
  placeholder = "Design a website hero for our blog post..." 
}: PromptInputProps) {
  const [isFocused, setIsFocused] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div 
      className={cn(
        'relative bg-white rounded-2xl shadow-soft border transition-all duration-200',
        isFocused ? 'border-primary-300 shadow-glow' : 'border-gray-200'
      )}
    >
      <div className="px-4 py-4">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          rows={1}
          className="w-full resize-none bg-transparent text-gray-900 placeholder-gray-400 
                     focus:outline-none text-base leading-relaxed"
          disabled={isLoading}
        />
      </div>
      
      <div className="flex items-center justify-between px-4 pb-4">
        {/* Attach button - UI only (file upload not implemented) */}
        <button 
          className="flex items-center gap-2 text-gray-300 cursor-not-allowed
                     text-sm font-medium transition-colors"
          disabled
          title="File attachment coming soon"
        >
          <Paperclip className="w-4 h-4" />
          Attach
        </button>
        
        <div className="flex items-center gap-3">
          {/* Mic button - UI only (voice input not implemented) */}
          <button 
            className="text-gray-300 cursor-not-allowed transition-colors"
            disabled
            title="Voice input coming soon"
          >
            <Mic className="w-5 h-5" />
          </button>
          
          <button
            onClick={onSubmit}
            disabled={isLoading || !value.trim()}
            className={cn(
              'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200',
              value.trim() && !isLoading
                ? 'bg-gray-900 text-white hover:bg-gray-800'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            )}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                Create
                <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
