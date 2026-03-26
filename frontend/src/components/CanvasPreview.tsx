'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Wrench, Eye, ChevronLeft, ChevronRight, Loader2, CheckCircle, Sparkles } from 'lucide-react';
import type { DesignElement, DesignResponse, AgentStep, DesignType } from '@/types';

interface CanvasPreviewProps {
  steps: AgentStep[];
  design: DesignResponse | null;
  isLoading: boolean;
  currentStep: string | null;
  designType: DesignType;
}

export function CanvasPreview({ 
  steps, 
  design, 
  isLoading, 
  currentStep,
  designType 
}: CanvasPreviewProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isComplete = !isLoading && design !== null;
  
  // For slides, we could have multiple slides
  const totalSlides = designType === 'slides' ? 3 : 1; // Simulate multiple slides

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="h-full bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden flex flex-col"
    >
      {/* Header */}
      <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-slate-50 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 text-primary-500 animate-spin" />
              <span className="text-sm font-medium text-gray-700">Generating...</span>
            </>
          ) : isComplete ? (
            <>
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium text-gray-700">Design Ready</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-medium text-gray-700">Preview</span>
            </>
          )}
        </div>
        {design && (
          <span className="text-xs text-gray-500">
            {design.elements.length} elements
          </span>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {/* Thinking Phase */}
          {isLoading && !design && (
            <motion.div
              key="thinking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 p-4 overflow-y-auto"
            >
              <ThinkingView steps={steps} currentStep={currentStep} />
            </motion.div>
          )}

          {/* Design Preview Phase */}
          {design && (
            <motion.div
              key="preview"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="absolute inset-0 p-4 flex flex-col"
            >
              <DesignCanvas 
                design={design} 
                designType={designType}
                currentSlide={currentSlide}
              />
            </motion.div>
          )}

          {/* Empty State */}
          {!isLoading && !design && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="text-center text-gray-400">
                <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p className="text-sm">Your design will appear here</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Slide Navigation (for slides type) */}
      {design && designType === 'slides' && (
        <div className="px-4 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <button
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className="p-2 rounded-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2">
            {Array.from({ length: totalSlides }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentSlide ? 'bg-primary-500' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          
          <button
            onClick={() => setCurrentSlide(Math.min(totalSlides - 1, currentSlide + 1))}
            disabled={currentSlide === totalSlides - 1}
            className="p-2 rounded-lg hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Design Info Footer */}
      {design && (
        <div className="px-4 py-2 bg-gray-50 border-t border-gray-100">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <span>Type: <span className="font-medium text-gray-700 capitalize">{design.metadata.type}</span></span>
            <code className="bg-gray-200 px-1.5 py-0.5 rounded font-mono">
              {design.id.substring(0, 8)}...
            </code>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function ThinkingView({ steps, currentStep }: { steps: AgentStep[]; currentStep: string | null }) {
  return (
    <div className="space-y-4">
      {/* Current thinking indicator */}
      {currentStep && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-3 bg-primary-50 rounded-xl border border-primary-100"
        >
          <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
            <Loader2 className="w-4 h-4 text-primary-600 animate-spin" />
          </div>
          <div>
            <p className="text-sm text-primary-700 font-medium">{currentStep}</p>
          </div>
        </motion.div>
      )}

      {/* Steps */}
      <AnimatePresence mode="popLayout">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden"
          >
            <div className="p-3 space-y-2">
              {/* Step number badge */}
              <div className="flex items-center gap-2">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary-100 text-primary-700 text-xs font-bold">
                  {index + 1}
                </span>
              </div>

              {/* Thought */}
              <div className="flex gap-2">
                <Brain className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">{step.thought}</p>
              </div>

              {/* Action */}
              <div className="flex gap-2">
                <Wrench className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                <code className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                  {step.action}
                </code>
              </div>

              {/* Observation (truncated) */}
              {step.observation && (
                <div className="flex gap-2">
                  <Eye className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-500 truncate max-w-[200px]">
                    {step.observation.substring(0, 100)}...
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function DesignCanvas({ 
  design, 
  designType,
  currentSlide 
}: { 
  design: DesignResponse; 
  designType: DesignType;
  currentSlide: number;
}) {
  // Calculate aspect ratio based on design type
  const getAspectRatio = () => {
    switch (designType) {
      case 'slides': return 'aspect-[16/9]';
      case 'social': return 'aspect-square';
      case 'document': return 'aspect-[8.5/11]';
      default: return 'aspect-video';
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <motion.div
        key={currentSlide}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className={`relative ${getAspectRatio()} max-h-full bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200 mx-auto w-full`}
      >
        {/* Canvas content */}
        <div className="absolute inset-0 p-4">
          {design.elements.map((element, index) => (
            <DesignElementRenderer 
              key={element.id} 
              element={element} 
              index={index}
            />
          ))}
        </div>

        {/* Grid overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-5"
          style={{
            backgroundImage: 'linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/* Slide number indicator */}
        {designType === 'slides' && (
          <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
            Slide {currentSlide + 1}
          </div>
        )}
      </motion.div>
    </div>
  );
}

function DesignElementRenderer({ element, index }: { element: DesignElement; index: number }) {
  const baseStyle: React.CSSProperties = {
    position: 'absolute',
    left: `${(element.x / 800) * 100}%`,
    top: `${(element.y / 600) * 100}%`,
    width: `${(element.width / 800) * 100}%`,
    height: `${(element.height / 600) * 100}%`,
    backgroundColor: element.style.backgroundColor,
    color: element.style.color,
    fontSize: element.style.fontSize ? `${Math.max(element.style.fontSize * 0.4, 10)}px` : undefined,
    fontFamily: element.style.fontFamily,
    fontWeight: element.style.fontWeight,
    borderRadius: element.style.borderRadius,
    padding: element.style.padding ? `${element.style.padding * 0.3}px` : undefined,
    opacity: element.style.opacity,
    display: 'flex',
    alignItems: 'center',
    justifyContent: element.type === 'container' ? 'center' : 'flex-start',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.3 }}
      style={baseStyle}
      className="overflow-hidden"
    >
      {element.content && (
        <span className="truncate">{element.content}</span>
      )}
    </motion.div>
  );
}
