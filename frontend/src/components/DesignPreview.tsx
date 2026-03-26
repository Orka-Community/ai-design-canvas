'use client';

import { motion } from 'framer-motion';
import type { DesignElement, DesignResponse } from '@/types';

interface DesignPreviewProps {
  design: DesignResponse | null;
  isLoading: boolean;
}

export function DesignPreview({ design, isLoading }: DesignPreviewProps) {
  if (!design && !isLoading) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-soft overflow-hidden">
      <div className="px-4 py-3 bg-gradient-to-r from-gray-50 to-slate-50 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-gray-900">Design Preview</span>
          {design && (
            <span className="text-xs text-gray-500">
              {design.elements.length} elements
            </span>
          )}
        </div>
      </div>

      <div className="p-4">
        {isLoading && !design ? (
          <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-50 rounded-xl flex items-center justify-center">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-primary-100 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full"
                />
              </div>
              <p className="text-sm text-gray-500">Generating design...</p>
            </div>
          </div>
        ) : design ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative aspect-video bg-gradient-to-br from-slate-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200"
          >
            {/* Canvas */}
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
              className="absolute inset-0 pointer-events-none opacity-10"
              style={{
                backgroundImage: 'linear-gradient(to right, #6366f1 1px, transparent 1px), linear-gradient(to bottom, #6366f1 1px, transparent 1px)',
                backgroundSize: '40px 40px',
              }}
            />
          </motion.div>
        ) : null}

        {/* Design info */}
        {design && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 p-3 bg-gray-50 rounded-lg"
          >
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Type:</span>
                <span className="ml-2 font-medium text-gray-900 capitalize">{design.metadata.type}</span>
              </div>
              <div>
                <span className="text-gray-500">ID:</span>
                <code className="ml-2 text-xs bg-gray-200 px-1.5 py-0.5 rounded font-mono">
                  {design.id.substring(0, 8)}...
                </code>
              </div>
            </div>
          </motion.div>
        )}
      </div>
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
    fontSize: element.style.fontSize ? `${element.style.fontSize * 0.5}px` : undefined,
    fontFamily: element.style.fontFamily,
    fontWeight: element.style.fontWeight,
    borderRadius: element.style.borderRadius,
    padding: element.style.padding ? `${element.style.padding * 0.5}px` : undefined,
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
