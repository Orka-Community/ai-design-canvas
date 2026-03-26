'use client';

import { cn } from '@/lib/utils';
import { 
  Presentation, 
  Instagram, 
  FileText, 
  GitBranch, 
  Layout, 
  Search,
  MoreHorizontal 
} from 'lucide-react';
import type { DesignType } from '@/types';

interface DesignTypeSelectorProps {
  selected: DesignType;
  onSelect: (type: DesignType) => void;
}

const designTypes: { type: DesignType; label: string; icon: React.ReactNode }[] = [
  { type: 'slides', label: 'Slides', icon: <Presentation className="w-4 h-4" /> },
  { type: 'social', label: 'Social', icon: <Instagram className="w-4 h-4" /> },
  { type: 'document', label: 'Document', icon: <FileText className="w-4 h-4" /> },
  { type: 'diagram', label: 'Diagram', icon: <GitBranch className="w-4 h-4" /> },
  { type: 'ui-design', label: 'UI Design', icon: <Layout className="w-4 h-4" /> },
  { type: 'research', label: 'Research', icon: <Search className="w-4 h-4" /> },
  { type: 'other', label: 'Other', icon: <MoreHorizontal className="w-4 h-4" /> },
];

export function DesignTypeSelector({ selected, onSelect }: DesignTypeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {designTypes.map(({ type, label, icon }) => (
        <button
          key={type}
          onClick={() => onSelect(type)}
          className={cn(
            'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
            'border hover:shadow-sm',
            selected === type
              ? 'bg-gray-900 text-white border-gray-900'
              : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300'
          )}
        >
          {icon}
          {label}
        </button>
      ))}
    </div>
  );
}
