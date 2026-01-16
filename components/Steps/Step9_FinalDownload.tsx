import React from 'react';
import { StepProps } from '../../types';
import { Download, RotateCcw, Edit3 } from 'lucide-react';

export const Step9_FinalDownload: React.FC<StepProps> = ({ data, updateData }) => {
  
  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([data.finalDocument], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${data.courseTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_syllabus.txt`;
    document.body.appendChild(element); 
    element.click();
    document.body.removeChild(element);
  };

  const handleRestart = () => {
    window.location.reload();
  };

  return (
    <div className="w-full space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Your Syllabus is Ready</h2>
          <p className="text-slate-500">Here is the complete OBE syllabus package. You can make final edits below.</p>
        </div>
        <div className="flex gap-2">
            <button 
                onClick={handleRestart}
                className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50"
            >
                <RotateCcw size={16} />
                New Course
            </button>
            <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-md font-medium"
            >
                <Download size={18} />
                Download .txt
            </button>
        </div>
      </div>

      <div className="flex-1 relative">
        <textarea 
            className="w-full h-full min-h-[60vh] p-8 text-sm font-mono leading-relaxed resize-none focus:outline-none focus:ring-4 focus:ring-blue-100 text-slate-800 bg-white rounded-2xl border-2 border-blue-400 shadow-xl transition-all"
            value={data.finalDocument}
            onChange={(e) => updateData({ finalDocument: e.target.value })}
            placeholder="Your generated syllabus will appear here..."
        />
        <div className="absolute top-4 right-6 bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 border border-blue-100 pointer-events-none opacity-80">
            <Edit3 size={12} />
            Editable
        </div>
      </div>
    </div>
  );
};