import { GoogleGenAI } from "@google/genai";
import { SyllabusData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

export const generateCourseDescriptionAndCOs = async (title: string, numCOs: number): Promise<{ description: string; outcomes: string }> => {
  const prompt = `
    You are an expert Curriculum Developer specializing in Outcome-Based Education (OBE).
    
    Task: Create a Course Description and Course Outcomes (COs).
    Course Title: "${title}"
    Number of COs required: ${numCOs}

    Guidelines:
    1. Course Description: Concise but comprehensive.
    2. Course Outcomes: 
       - Must use behavioral action verbs (Bloom's Taxonomy) appropriate for higher levels (Analyze, Evaluate, Create) for the final outcomes.
       - Must align with Program Outcomes (general engineering/professional expectations).
       - Must be student-centered actions, measurable, and assessable.
       - Do NOT explicitly name "Bloom's Taxonomy" in the text, just apply it.

    Format the output as JSON with keys: "description" (string) and "outcomes" (string, bulleted list).
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const result = JSON.parse(response.text || "{}");
    return {
      description: result.description || "Error generating description.",
      outcomes: result.outcomes || "Error generating outcomes."
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate course details.");
  }
};

export const generateWeeklyOutline = async (data: SyllabusData): Promise<string> => {
  const prompt = `
    Context: OBE Syllabus Creation.
    Course: ${data.courseTitle}
    Description: ${data.courseDescription}
    COs: ${data.courseOutcomes}
    Duration: ${data.durationWeeks} weeks
    Sessions per week: ${data.sessionsPerWeek}
    Hours per session: ${data.hoursPerSession}

    Task: Create a Week-by-Week Course Outline.
    
    Guidelines:
    - Cover exactly ${data.durationWeeks} weeks.
    - Break down each week into ${data.sessionsPerWeek} sessions.
    - Label sessions by type: Lecture, Activity, Discussion, Assignment, or Assessment.
    - Ensure alignment: Connect weekly topics to the COs.
    - Pattern: Learning -> Output -> Assessment.
    
    Output Format: Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate outline.");
  }
};

export const generateSlidesAndAssignments = async (data: SyllabusData): Promise<{ slides: string; assignments: string }> => {
  const prompt = `
    Context: OBE Syllabus Creation.
    Course: ${data.courseTitle}
    Weekly Outline: ${data.weeklyOutline}
    COs: ${data.courseOutcomes}

    Task 1: Create a Slide Deck Outline.
    - For key lessons, provide Slide Titles, Key Points, Suggested Visuals, and CO Alignment.
    - NOT a full presentation, just the structure.

    Task 2: Create Assignments & Class Discussion Questions.
    - Assignments must produce tangible Course Outputs.
    - Discussion questions must target intended cognitive levels.
    - Clearly align with COs.

    Format the output as JSON with keys: "slides" (markdown string) and "assignments" (markdown string).
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    const result = JSON.parse(response.text || "{}");
    return {
      slides: result.slides || "",
      assignments: result.assignments || ""
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate slides and assignments.");
  }
};

export const generateAssessments = async (data: SyllabusData): Promise<string> => {
  const prompt = `
    Context: OBE Syllabus Creation.
    Course: ${data.courseTitle}
    COs: ${data.courseOutcomes}
    Requested Assessment Format: ${data.assessmentType}

    Task: Generate Assessments and Rubrics.
    - Create specific assessment items aligned to the COs.
    - Provide Answer Keys (if applicable) or Evaluation Criteria.
    - Create Rubrics (Analytic or Holistic) for the assessments.
    
    Output Format: Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate assessments.");
  }
};

export const generateFinalSyllabus = async (data: SyllabusData): Promise<string> => {
  const prompt = `
    Context: Finalizing OBE Syllabus.
    
    Data:
    - Course: ${data.courseTitle}
    - Description: ${data.courseDescription}
    - Outcomes: ${data.courseOutcomes}
    - Structure: ${data.durationWeeks} weeks, ${data.sessionsPerWeek} sessions/week, ${data.hoursPerSession} hours/session
    - Weekly Outline: ${data.weeklyOutline}
    - Slide Structure: ${data.slideDeckStructure}
    - Assignments/Discussions: ${data.assignmentsAndDiscussions}
    - Assessments/Rubrics: ${data.assessments}

    Task: Compile the complete, cohesive Syllabus Package.
    - Validate coherence and OBE alignment.
    - Structure it clearly with headers.
    - This text will be downloaded by the user as a syllabus file.
    
    Output Format: Clean, well-formatted Text (Markdown compatible).
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
    });
    return response.text || "";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to compile final syllabus.");
  }
};