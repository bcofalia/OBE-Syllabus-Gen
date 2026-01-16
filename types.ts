export interface SyllabusData {
  courseTitle: string;
  numCOs: number;
  courseDescription: string;
  courseOutcomes: string;
  durationWeeks: number;
  sessionsPerWeek: number;
  hoursPerSession: number;
  weeklyOutline: string;
  slideDeckStructure: string;
  assignmentsAndDiscussions: string;
  assessmentType: string;
  assessments: string;
  finalDocument: string;
}

export enum Step {
  CourseInfo = 1,
  ReviewCOs = 2,
  ScheduleInfo = 3,
  ReviewOutline = 4,
  ReviewSlidesAssignments = 5,
  AssessmentInfo = 6,
  ReviewAssessments = 7,
  Confirmation = 8,
  FinalDownload = 9
}

export interface StepProps {
  data: SyllabusData;
  updateData: (fields: Partial<SyllabusData>) => void;
  onNext: () => void;
  onBack: () => void;
  isLoading: boolean;
}