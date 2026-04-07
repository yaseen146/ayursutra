'use client';

import { Sparkles, ArrowLeft, HeartPulse } from 'lucide-react';

interface DietDisplayProps {
  dietText: string;
  onReset: () => void;
}

export default function DietDisplay({ dietText, onReset }: DietDisplayProps) {
  return (
    <div className="bg-white rounded-3xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-500 border border-green-50">
      
      {/* Header section */}
      <div className="bg-gradient-to-r from-green-700 to-emerald-600 p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Sparkles className="text-yellow-300" /> AI Diet Generated
            </h2>
            <p className="text-green-100 mt-2 flex items-center gap-2">
              <HeartPulse size={16} /> Tailored to the dosha profile
            </p>
          </div>
          <button 
            onClick={onReset}
            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-5 py-2.5 rounded-full backdrop-blur-md transition text-sm font-medium"
          >
            <ArrowLeft size={16} /> New Patient
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-8 pb-12">
        <div className="prose prose-green max-w-none text-gray-700">
          {dietText.split('\n').map((line, i) => {
            // Handle markdown-like formatting simply
            if (line.startsWith('### ')) {
              return <h3 key={i} className="text-xl font-bold text-green-800 mt-6 mb-3">{line.replace('### ', '')}</h3>
            }
            if (line.startsWith('## ')) {
              return <h2 key={i} className="text-2xl font-bold text-green-900 mt-8 mb-4 border-b border-green-100 pb-2">{line.replace('## ', '')}</h2>
            }
            if (line.startsWith('# ')) {
              return <h1 key={i} className="text-3xl font-extrabold text-green-900 mt-8 mb-4">{line.replace('# ', '')}</h1>
            }
            if (line.startsWith('- ') || line.startsWith('* ')) {
              return (
                <li key={i} className="ml-4 mb-2 flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  <span>{line.replace(/^[-*] /, '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</span>
                </li>
              );
            }
            if (line.trim() === '') return <div key={i} className="h-4"></div>;
            
            // Bold text handling
            const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            return <p key={i} className="mb-3 leading-relaxed" dangerouslySetInnerHTML={{ __html: formattedLine }}></p>
          })}
        </div>
      </div>
    </div>
  );
}
