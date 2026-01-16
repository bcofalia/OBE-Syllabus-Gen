import React, { useState } from 'react';
import { StepWizard } from './components/Layout/StepWizard';
import { Step1_CourseInfo } from './components/Steps/Step1_CourseInfo';
import { Step3_Schedule } from './components/Steps/Step3_Schedule';
import { Step6_Assessment } from './components/Steps/Step6_Assessment';
import { GenericReviewStep } from './components/Steps/GenericReviewStep';
import { Step8_Confirmation } from './components/Steps/Step8_Confirmation';
import { Step9_FinalDownload } from './components/Steps/Step9_FinalDownload';
import { SyllabusData, Step } from './types';
import { 
  generateCourseDescriptionAndCOs, 
  generateWeeklyOutline, 
  generateSlidesAndAssignments, 
  generateAssessments, 
  generateFinalSyllabus 
} from './services/geminiService';

const initialData: SyllabusData = {
  courseTitle: '',
  numCOs: 5,
  courseDescription: '',
  courseOutcomes: '',
  durationWeeks: 14,
  sessionsPerWeek: 3,
  hoursPerSession: 1.5,
  weeklyOutline: '',
  slideDeckStructure: '',
  assignmentsAndDiscussions: '',
  assessmentType: '',
  assessments: '',
  finalDocument: ''
};

function App() {
  const [currentStep, setCurrentStep] = useState<Step>(Step.CourseInfo);
  const [data, setData] = useState<SyllabusData>(initialData);
  const [isLoading, setIsLoading] = useState(false);

  const updateData = (fields: Partial<SyllabusData>) => {
    setData(prev => ({ ...prev, ...fields }));
  };

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  const handleNext = async () => {
    setIsLoading(true);
    try {
      switch (currentStep) {
        case Step.CourseInfo:
          const info = await generateCourseDescriptionAndCOs(data.courseTitle, data.numCOs);
          updateData({ 
            courseDescription: info.description, 
            courseOutcomes: info.outcomes 
          });
          nextStep();
          break;

        case Step.ReviewCOs:
          nextStep(); // Just review
          break;

        case Step.ScheduleInfo:
          const outline = await generateWeeklyOutline(data);
          updateData({ weeklyOutline: outline });
          nextStep();
          break;

        case Step.ReviewOutline:
          const content = await generateSlidesAndAssignments(data);
          updateData({ 
            slideDeckStructure: content.slides,
            assignmentsAndDiscussions: content.assignments
          });
          nextStep();
          break;
        
        case Step.ReviewSlidesAssignments:
          nextStep(); // Just review
          break;

        case Step.AssessmentInfo:
          const assessmentContent = await generateAssessments(data);
          updateData({ assessments: assessmentContent });
          nextStep();
          break;

        case Step.ReviewAssessments:
          nextStep(); // Just review
          break;

        case Step.Confirmation:
          const finalDoc = await generateFinalSyllabus(data);
          updateData({ finalDocument: finalDoc });
          nextStep();
          break;
        
        default:
          nextStep();
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong with the AI generation. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep = () => {
    const props = {
      data,
      updateData,
      onNext: handleNext,
      onBack: prevStep,
      isLoading
    };

    switch (currentStep) {
      case Step.CourseInfo:
        return <Step1_CourseInfo {...props} />;
      
      case Step.ReviewCOs:
        return (
          <GenericReviewStep 
            {...props} 
            title="Review Course Details" 
            subtitle="I've generated a description and outcomes based on OBE principles."
            fieldKeys={[
              { key: 'courseDescription', label: 'Course Description' },
              { key: 'courseOutcomes', label: 'Course Outcomes' }
            ]}
          />
        );

      case Step.ScheduleInfo:
        return <Step3_Schedule {...props} />;

      case Step.ReviewOutline:
        return (
          <GenericReviewStep 
            {...props} 
            title="Review Weekly Outline" 
            subtitle="Here is the week-by-week breakdown aligned with your outcomes."
            fieldKeys={[
              { key: 'weeklyOutline', label: 'Weekly Outline' }
            ]}
            nextLabel="Generate Content"
          />
        );

      case Step.ReviewSlidesAssignments:
        return (
          <GenericReviewStep 
            {...props} 
            title="Review Learning Content" 
            subtitle="I've structured the slide decks and created assignments."
            fieldKeys={[
              { key: 'slideDeckStructure', label: 'Slide Deck Structure' },
              { key: 'assignmentsAndDiscussions', label: 'Assignments & Discussions' }
            ]}
          />
        );

      case Step.AssessmentInfo:
        return <Step6_Assessment {...props} />;

      case Step.ReviewAssessments:
        return (
          <GenericReviewStep 
            {...props} 
            title="Review Assessments" 
            subtitle="Here are the assessments and rubrics tailored to your format."
            fieldKeys={[
              { key: 'assessments', label: 'Assessments & Rubrics' }
            ]}
          />
        );

      case Step.Confirmation:
        return <Step8_Confirmation {...props} />;

      case Step.FinalDownload:
        return <Step9_FinalDownload {...props} />;

      default:
        return <div>Step not found</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      <StepWizard currentStep={currentStep} />
      
      <main className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-6 md:p-8 flex flex-col">
        {renderStep()}
      </main>

      <footer className="py-6 text-center text-slate-400 text-sm">
        <p>OBE Syllabus Architect • Powered by Gemini AI</p>
      </footer>
    </div>
  );
}

export default App;