import React from 'react';
import ReactMarkdown from 'react-markdown';
import { StepProps } from '../../types';
import { Eye, Edit2, Zap } from 'lucide-react';

interface GenericReviewStepProps extends StepProps {
  title: string;
  subtitle: string;
  fieldKeys: { key: string; label: string }[];
  nextLabel?: string;
}

export const GenericReviewStep: React.FC<GenericReviewStepProps> = ({
  data,
  updateData,
  onNext,
  onBack,
  isLoading,
  title,
  subtitle,
  fieldKeys,
  nextLabel = 'Next'
}) => {
  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
          <p className="text-slate-500">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold uppercase tracking-wider border border-blue-100">
          <Zap size={14} className="animate-pulse" />
          Live OBE Alignment Sync
        </div>
      </div>

      <div className="space-y-12">
        {fieldKeys.map((field) => (
          <div key={field.key} className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs">
                  {field.label.charAt(0)}
                </span>
                {field.label}
              </h3>
              <div className="text-xs text-slate-400 font-medium">Step: OBE Content Review</div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {/* Editor Side */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase px-1">
                  <Edit2 size={12} />
                  Editor
                </div>
                <textarea
                  className="w-full min-h-[350px] p-5 text-sm leading-relaxed border border-slate-700 rounded-xl bg-slate-800 text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono shadow-inner"
                  value={(data as any)[field.key] || ''}
                  onChange={(e) => updateData({ [field.key]: e.target.value })}
                  placeholder={`Enter ${field.label.toLowerCase()} here...`}
                />
              </div>

              {/* Preview Side */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase px-1">
                  <Eye size={12} />
                  Formatted Preview
                </div>
                <div className="w-full min-h-[350px] max-h-[500px] overflow-y-auto p-8 bg-white rounded-xl border-2 border-slate-100 shadow-sm prose prose-slate prose-sm max-w-none">
                  {(data as any)[field.key] ? (
                    <ReactMarkdown>{(data as any)[field.key]}</ReactMarkdown>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-300 py-20 italic">
                      <Eye size={48} className="mb-4 opacity-20" />
                      No content to preview yet...
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 py-8 border-t border-slate-200">
        <button
          onClick={onBack}
          className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-4 px-6 rounded-xl transition-all shadow-sm active:scale-95"
        >
          Back
        </button>
        <button
          onClick={onNext}
          disabled={isLoading}
          className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all flex justify-center items-center shadow-lg shadow-blue-200 hover:shadow-blue-300 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center gap-3">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Architecting {nextLabel}...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              {nextLabel}
              <Zap size={18} fill="currentColor" />
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
