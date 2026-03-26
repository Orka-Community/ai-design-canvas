'use client';

import { useState, useCallback } from 'react';
import type { DesignResponse, AgentStep, DesignType } from '@/types';

interface UseDesignStreamReturn {
  steps: AgentStep[];
  design: DesignResponse | null;
  isLoading: boolean;
  error: string | null;
  currentStep: string | null;
  createDesign: (prompt: string, type: DesignType) => Promise<void>;
  reset: () => void;
}

export function useDesignStream(): UseDesignStreamReturn {
  const [steps, setSteps] = useState<AgentStep[]>([]);
  const [design, setDesign] = useState<DesignResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState<string | null>(null);

  const reset = useCallback(() => {
    setSteps([]);
    setDesign(null);
    setError(null);
    setCurrentStep(null);
  }, []);

  const createDesign = useCallback(async (prompt: string, type: DesignType) => {
    reset();
    setIsLoading(true);
    setCurrentStep('Initializing design agent...');

    try {
      const response = await fetch('http://localhost:3001/api/stream/design', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, type }),
      });

      if (!response.ok) {
        throw new Error('Failed to connect to design service');
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('No response body');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          if (line.startsWith('event: ')) {
            const eventType = line.substring(7);
            setCurrentStep(getStepMessage(eventType));
          } else if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.substring(6));
              handleEventData(data);
            } catch {
              // Ignore parse errors
            }
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
      setCurrentStep(null);
    }

    function handleEventData(data: Record<string, unknown>) {
      if (data.thought && data.action) {
        // It's a step
        const step = data as unknown as AgentStep;
        setSteps(prev => [...prev, step]);
        setCurrentStep(`Executing: ${step.action}`);
      } else if (data.design) {
        // It's the complete design
        setDesign(data.design as DesignResponse);
      } else if (data.message && typeof data.message === 'string') {
        if (data.message.includes('error') || data.message.includes('Error')) {
          setError(data.message);
        }
      }
    }
  }, [reset]);

  return {
    steps,
    design,
    isLoading,
    error,
    currentStep,
    createDesign,
    reset,
  };
}

function getStepMessage(eventType: string): string {
  switch (eventType) {
    case 'start':
      return 'Starting design generation...';
    case 'step':
      return 'Processing step...';
    case 'complete':
      return 'Finalizing design...';
    case 'done':
      return 'Complete!';
    default:
      return 'Processing...';
  }
}
