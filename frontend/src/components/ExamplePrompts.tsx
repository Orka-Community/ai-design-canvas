'use client';

import { FileText, Calendar, Sparkles, Newspaper, MessageSquare, Workflow, Layout, BarChart3 } from 'lucide-react';

interface ExamplePromptsProps {
  onSelect: (prompt: string) => void;
}

const examples = [
  { label: 'Sales one-pager', icon: <FileText className="w-4 h-4" /> },
  { label: 'Event invite', icon: <Calendar className="w-4 h-4" /> },
  { label: 'New feature', icon: <Sparkles className="w-4 h-4" /> },
  { label: 'Weekly news recap', icon: <Newspaper className="w-4 h-4" /> },
  { label: 'Pitch deck', icon: <MessageSquare className="w-4 h-4" /> },
  { label: 'Email flow', icon: <Workflow className="w-4 h-4" /> },
  { label: 'Dashboard UI', icon: <Layout className="w-4 h-4" /> },
  { label: 'Pricing page', icon: <Layout className="w-4 h-4" /> },
  { label: 'Competitive landscape', icon: <BarChart3 className="w-4 h-4" /> },
];

export function ExamplePrompts({ onSelect }: ExamplePromptsProps) {
  return (
    <div className="text-center">
      <p className="text-sm text-gray-500 mb-4">Examples</p>
      <div className="flex flex-wrap gap-2 justify-center max-w-2xl mx-auto">
        {examples.map(({ label, icon }) => (
          <button
            key={label}
            onClick={() => onSelect(`Create a ${label.toLowerCase()}`)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium
                       bg-white border border-gray-200 text-gray-700
                       hover:border-gray-300 hover:shadow-sm transition-all duration-200"
          >
            {icon}
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
