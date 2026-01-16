import React, { useState } from 'react';
import { StepProps } from '../../types';
import { BookOpen, ListOrdered } from 'lucide-react';

export const Step1_CourseInfo: React.FC<StepProps> = ({ data, updateData, onNext, isLoading }) => {
  const [error, setError] = useState('');

  const handleNext = () => {
    if (!data.courseTitle.trim()) {
      setError('Course Title is required.');
      return;
    }
    if (data.numCOs < 1) {
      setError('Please specify at least 1 Course Outcome.');
      return;
    }
    setError('');
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-900">Let's Start Your Syllabus</h2>
        <p className="text-slate-500">First, tell me about the course you want to design.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">Course Title</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <BookOpen className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              value={data.courseTitle}
              onChange={(e) => updateData({ courseTitle: e.target.value })}
              className="block w-full pl-10 pr-3 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="e.g. Introduction to Data Science"
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">
            How many Course Outcomes (COs) do you intend to have?
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <ListOrdered className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="number"
              min="1"
              max="10"
              value={data.numCOs}
              onChange={(e) => updateData({ numCOs: parseInt(e.target.value) || 0 })}
              className="block w-full pl-10 pr-3 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="e.g. 5"
            />
          </div>
          <p className="text-xs text-slate-500 bg-blue-50 p-3 rounded text-blue-800">
            Tip: We will follow a hierarchy where the highest CO aligns with upper cognitive levels (Analyze, Evaluate, Create).
          </p>
        </div>

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

        <button
          onClick={handleNext}
          disabled={isLoading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex justify-center items-center shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating Course Profile...
            </span>
          ) : (
            'Generate Description & COs'
          )}
        </button>
      </div>
    </div>
  );
}