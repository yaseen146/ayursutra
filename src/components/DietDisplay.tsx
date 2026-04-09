'use client';

import { ArrowLeft, Printer, FileText } from 'lucide-react';

interface DietDisplayProps {
  dietText: string;
  onReset: () => void;
}

export default function DietDisplay({ dietText, onReset }: DietDisplayProps) {
  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 print:hidden">
        <div className="flex items-center gap-3">
          <button 
            onClick={onReset}
            className="w-8 h-8 flex items-center justify-center rounded-md border border-neutral-200 hover:bg-neutral-50 text-neutral-600 transition-colors"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-neutral-900">Dietary Assessment</h2>
            <p className="text-neutral-500 text-xs">Generated via AI Engine</p>
          </div>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 px-5 py-2 hover:text-black rounded-md font-medium text-sm transition-colors"
          >
            <Printer size={14} /> Print / PDF
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        {/* Header section (just for printed or visual separator) */}
        <div className="bg-neutral-50 border-b border-neutral-100 px-8 py-5 flex items-center gap-3 print:bg-white print:border-neutral-300">
          <div className="w-8 h-8 bg-black rounded-md flex items-center justify-center print:border print:border-black print:bg-white print:text-black text-white">
            <FileText size={16} />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Ayurvedic Protocol</h3>
            <p className="text-xs text-neutral-500 font-mono mt-0.5">ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
          </div>
        </div>

        {/* Content Section */}
        <div className="px-8 py-10">
          <div className="prose prose-neutral max-w-none text-[15px] leading-relaxed">
            {dietText.split('\n').map((line, i) => {
              // Minimalist custom rendering instead of heavy prose plugin dependencies
              if (line.startsWith('### ')) {
                return <h3 key={i} className="text-lg font-semibold text-neutral-900 mt-8 mb-3 tracking-tight">{line.replace('### ', '')}</h3>
              }
              if (line.startsWith('## ')) {
                return <h2 key={i} className="text-xl font-semibold text-neutral-900 mt-10 mb-4 pb-2 border-b border-neutral-100 tracking-tight">{line.replace('## ', '')}</h2>
              }
              if (line.startsWith('# ')) {
                return <h1 key={i} className="text-2xl font-bold text-neutral-900 mt-2 mb-6 tracking-tight">{line.replace('# ', '')}</h1>
              }
              if (line.startsWith('- ') || line.startsWith('* ')) {
                return (
                  <div key={i} className="flex items-start gap-3 mb-2.5">
                    <span className="text-neutral-300 mt-1.5">•</span>
                    <span className="text-neutral-700" dangerouslySetInnerHTML={{ __html: line.replace(/^[-*] /, '').replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-neutral-900">$1</strong>') }}></span>
                  </div>
                );
              }
              if (line.trim() === '') return <div key={i} className="h-4"></div>;
              
              // Bold text handling
              const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-neutral-900">$1</strong>');
              return <p key={i} className="mb-4 text-neutral-700" dangerouslySetInnerHTML={{ __html: formattedLine }}></p>
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
