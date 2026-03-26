'use client';

import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { DesignTypeSelector } from '@/components/DesignTypeSelector';
import { ExamplePrompts } from '@/components/ExamplePrompts';
import { PromptInput } from '@/components/PromptInput';
import { CanvasPreview } from '@/components/CanvasPreview';
import { useDesignStream } from '@/hooks/useDesignStream';
import type { DesignType } from '@/types';

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [designType, setDesignType] = useState<DesignType>('slides');
  
  const { 
    steps, 
    design, 
    isLoading, 
    error, 
    currentStep, 
    createDesign,
    reset 
  } = useDesignStream();

  const handleCreate = async () => {
    if (!prompt.trim()) return;
    await createDesign(prompt, designType);
  };

  const handleExampleSelect = (examplePrompt: string) => {
    setPrompt(examplePrompt);
    reset();
  };

  const showPreview = isLoading || steps.length > 0 || design;

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-4 px-6 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-2">
          <span className="font-bold text-xl text-gray-900">AI Design Canvas</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>Powered by</span>
          <span className="font-semibold text-primary-600">OrkaJS</span>
        </div>
      </header>

      {/* Main Content - Split Layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Input */}
        <div className={`flex flex-col transition-all duration-500 ease-out ${
          showPreview ? 'w-1/2 lg:w-2/5' : 'w-full'
        }`}>
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-8 overflow-y-auto">
            {/* Hero */}
            <div className={`text-center mb-8 transition-all duration-300 ${showPreview ? 'scale-95' : ''}`}>
              <h1 className={`font-bold text-gray-900 mb-4 tracking-tight transition-all duration-300 ${
                showPreview ? 'text-2xl md:text-3xl' : 'text-4xl md:text-5xl'
              }`}>
                Finally, AI designs you
                <span className="relative inline-block ml-2">
                  <span className="highlight-box text-white">can edit</span>
                </span>
              </h1>
              {!showPreview && (
                <p className="text-lg text-gray-500 max-w-xl mx-auto">
                  Create fully-editable, on-brand visual assets on a real canvas you control.
                </p>
              )}
            </div>

            {/* Input Section */}
            <div className="w-full max-w-lg space-y-5">
              <DesignTypeSelector selected={designType} onSelect={setDesignType} />
              
              <PromptInput
                value={prompt}
                onChange={setPrompt}
                onSubmit={handleCreate}
                isLoading={isLoading}
              />

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                  {error}
                </div>
              )}

              {/* Examples - only show when no preview */}
              {!showPreview && (
                <div className="mt-8">
                  <ExamplePrompts onSelect={handleExampleSelect} />
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <footer className="py-4 text-center text-xs text-gray-400 border-t border-gray-100">
            Built with{' '}
            <a 
              href="https://github.com/orka-ai/orkajs" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-500 hover:underline"
            >
              OrkaJS
            </a>
          </footer>
        </div>

        {/* Right Panel - Preview (slides in from right) */}
        <AnimatePresence>
          {showPreview && (
            <div className="w-1/2 lg:w-3/5 border-l border-gray-200 bg-gray-50 p-4">
              <CanvasPreview
                steps={steps}
                design={design}
                isLoading={isLoading}
                currentStep={currentStep}
                designType={designType}
              />
            </div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
