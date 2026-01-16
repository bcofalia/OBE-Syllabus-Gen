import React, { useState } from 'react';
import { StepProps } from '../../types';
import { Calendar, Clock, Timer } from 'lucide-react';

export const Step3_Schedule: React.FC<StepProps> = ({ data, updateData, onNext, onBack, isLoading }) => {
  const [error, setError] = useState('');

  const handleNext = () => {
    if (data.durationWeeks < 1) {
      setError('Duration must be at least 1 week.');
      return;
    }
    if (data.sessionsPerWeek < 1) {
      setError('Sessions per week must be at least 1.');
      return;
    }
    if (data.hoursPerSession <= 0) {
      setError('Hours per session must be greater than 0.');
      return;
    }
    setError('');
    onNext();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-slate-900">Course Schedule</h2>
        <p className="text-slate-500">Define the timeline to structure the weekly outline.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Course Duration (Weeks)</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="number"
                min="1"
                value={data.durationWeeks}
                onChange={(e) => updateData({ durationWeeks: parseInt(e.target.value) || 0 })}
                className="block w-full pl-10 pr-3 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
            <div className="flex gap-2 mt-1">
              <button onClick={() => updateData({durationWeeks: 11})} className="text-xs bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-slate-600">11 Weeks</button>
              <button onClick={() => updateData({durationWeeks: 14})} className="text-xs bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-slate-600">14 Weeks</button>
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Sessions per Week</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Clock className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="number"
                min="1"
                value={data.sessionsPerWeek}
                onChange={(e) => updateData({ sessionsPerWeek: parseInt(e.target.value) || 0 })}
                className="block w-full pl-10 pr-3 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">Hours per Session</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Timer className="h-5 w-5 text-slate-400" />
              </div>
              <input
                type="number"
                min="0.5"
                step="0.5"
                value={data.hoursPerSession}
                onChange={(e) => updateData({ hoursPerSession: parseFloat(e.target.value) || 0 })}
                className="block w-full pl-10 pr-3 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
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
              Planning Week-by-Week...
            </span>
          ) : (
            'Generate Weekly Outline'
          )}
          </button>
        </div>
      </div>
    </div>
  );
};