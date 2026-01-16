import React, { useState } from 'react';
import { StepProps } from '../../types';
import { ClipboardCheck } from 'lucide-react';

export const Step6_Assessment: React.FC<StepProps> = ({ data, updateData, onNext, onBack, isLoading }) => {
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!data.assessmentType.trim()) {
      setError('Please specify an assessment format.');
      return;
    }
    setError('');
    onNext();
  };

  const suggestions = [
    "Multiple Choice Questions",
    "Essay / Long Form",
    "Project-Based Performance",
    "Oral Presentation with Rubric",
    "Code Implementation & Test"
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-900">Assessment Strategy</h2>
        <p className="text-slate-500">How do you want to evaluate student performance?</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">What assessment format would you like to use?</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <ClipboardCheck className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              value={data.assessmentType}
              onChange={(e) => updateData({ assessmentType: e.target.value })}
              className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-shadow"
              placeholder="e.g. Multiple choice and final project rubric"
            />
          </div>
          <div className="flex flex-wrap gap-2 mt-2">
            {suggestions.map(s => (
              <button 
                key={s}
                onClick={() => updateData({ assessmentType: s })}
                className="text-xs bg-slate-100 hover:bg-blue-50 hover:text-blue-600 border border-transparent hover:border-blue-200 px-3 py-1.5 rounded-full transition-all"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

        <div className="flex gap-4 pt-4">
          <button
            onClick={onBack}
            className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={isLoading}
            className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex justify-center items-center shadow-md disabled:opacity-50"
          >
             {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Assessments...
            </span>
          ) : (
            'Generate Assessment & Rubrics'
          )}
          </button>
        </div>
      </div>
    </div>
  );
};