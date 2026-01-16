import React from 'react';
import { Step } from '../../types';
import { CheckCircle2, Circle } from 'lucide-react';

interface StepWizardProps {
  currentStep: Step;
}

const steps = [
  { id: Step.CourseInfo, label: 'Course Info' },
  { id: Step.ReviewCOs, label: 'Review COs' },
  { id: Step.ScheduleInfo, label: 'Schedule' },
  { id: Step.ReviewOutline, label: 'Outline' },
  { id: Step.ReviewSlidesAssignments, label: 'Content' },
  { id: Step.AssessmentInfo, label: 'Assessment' },
  { id: Step.ReviewAssessments, label: 'Rubrics' },
  { id: Step.Confirmation, label: 'Confirm' },
  { id: Step.FinalDownload, label: 'Finish' },
];

export const StepWizard: React.FC<StepWizardProps> = ({ currentStep }) => {
  return (
    <div className="w-full bg-white border-b border-slate-200 py-4 px-6 overflow-x-auto">
      <div className="flex items-center justify-between min-w-max mx-auto max-w-6xl">
        {steps.map((step, index) => {
          const isActive = step.id === currentStep;
          const isCompleted = step.id < currentStep;

          return (
            <div key={step.id} className="flex items-center">
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors duration-300 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                      : isCompleted
                      ? 'bg-green-500 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <span className="text-xs font-bold">{index + 1}</span>
                  )}
                </div>
                <span
                  className={`text-[10px] font-medium uppercase tracking-wider ${
                    isActive ? 'text-blue-700' : isCompleted ? 'text-green-600' : 'text-slate-400'
                  }`}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 w-8 sm:w-12 mx-2 mb-4 transition-colors duration-300 ${
                    isCompleted ? 'bg-green-500' : 'bg-slate-100'
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};