'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Wrench, Eye, CheckCircle, Loader2 } from 'lucide-react';
import type { AgentStep } from '@/types';

interface ThinkingStepsProps {
  steps: AgentStep[];
  isLoading: boolean;
  currentStep?: string;
}

export function ThinkingSteps({ steps, isLoading, currentStep }: ThinkingStepsProps) {
  if (steps.length === 0 && !isLoading) return null;

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200 shadow-soft overflow-hidden">
      <div className="px-4 py-3 bg-gradient-to-r from-primary-50 to-purple-50 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary-600" />
          <span className="font-semibold text-gray-900">AI Thinking Process</span>
          {isLoading && (
            <Loader2 className="w-4 h-4 text-primary-500 animate-spin ml-auto" />
          )}
        </div>
      </div>

      <div className="max-h-80 overflow-y-auto">
        <AnimatePresence mode="popLayout">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="border-b border-gray-100 last:border-0"
            >
              <div className="p-4 space-y-3">
                {/* Step number */}
                <div className="flex items-center gap-2">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-700 text-xs font-bold">
                    {index + 1}
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    Step {index + 1}
                  </span>
                </div>

                {/* Thought */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex gap-3"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                    <Brain className="w-4 h-4 text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-purple-600 mb-1">Thinking</p>
                    <p className="text-sm text-gray-700 leading-relaxed">{step.thought}</p>
                  </div>
                </motion.div>

                {/* Action */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex gap-3"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                    <Wrench className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-blue-600 mb-1">Action</p>
                    <code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-800 font-mono">
                      {step.action}
                    </code>
                  </div>
                </motion.div>

                {/* Observation */}
                {step.observation && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex gap-3"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                      <Eye className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-green-600 mb-1">Observation</p>
                      <pre className="text-xs bg-gray-50 p-2 rounded overflow-x-auto text-gray-600 max-h-24 overflow-y-auto">
                        {step.observation.length > 300 
                          ? step.observation.substring(0, 300) + '...' 
                          : step.observation}
                      </pre>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}

          {/* Loading indicator for current step */}
          {isLoading && currentStep && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 bg-primary-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
                  <Loader2 className="w-4 h-4 text-primary-600 animate-spin" />
                </div>
                <div>
                  <p className="text-sm text-primary-700 font-medium">{currentStep}</p>
                  <p className="text-xs text-primary-500">Processing...</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Completion indicator */}
      {!isLoading && steps.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-4 py-3 bg-green-50 border-t border-green-100"
        >
          <div className="flex items-center gap-2 text-green-700">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Design generation complete</span>
          </div>
        </motion.div>
      )}
    </div>
  );
}
