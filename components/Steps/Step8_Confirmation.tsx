import React from 'react';
import { StepProps } from '../../types';
import { CheckCheck } from 'lucide-react';

export const Step8_Confirmation: React.FC<StepProps> = ({ onNext, onBack, isLoading }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 mt-10">
      <div className="text-center space-y-4">
        <div className="mx-auto bg-green-100 w-20 h-20 rounded-full flex items-center justify-center">
          <CheckCheck className="h-10 w-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">Ready to Finalize?</h2>
        <p className="text-slate-500 text-lg">
          We have gathered all the components: Course Info, Outcomes, Weekly Schedule, Slide Structures, Assignments, and Assessments.
        </p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <p className="text-slate-700 leading-relaxed mb-6">
          I will now compile everything into a cohesive, formatted syllabus package. This final document will check for coherence and alignment with OBE principles one last time.
        </p>

        <div className="flex gap-4">
          <button
            onClick={onBack}
            className="flex-1 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-lg transition-colors"
          >
            Review Again
          </button>
          <button
            onClick={onNext}
            disabled={isLoading}
            className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex justify-center items-center shadow-md disabled:opacity-50"
          >
             {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Finalizing Syllabus...
            </span>
          ) : (
            'Generate Final Document'
          )}
          </button>
        </div>
      </div>
    </div>
  );
};