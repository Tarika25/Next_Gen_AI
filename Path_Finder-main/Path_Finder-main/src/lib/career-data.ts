export type AcademicGroup = 'bio-maths' | 'computer-science' | 'pure-science' | 'commerce' | 'arts';
export type Career = 'Engineering' | 'Doctor' | 'Lawyer' | 'Liberal Arts';

export const ACADEMIC_GROUPS: { value: AcademicGroup; label: string }[] = [
  { value: 'bio-maths', label: 'Bio-Maths' },
  { value: 'computer-science', label: 'Computer Science' },
  { value: 'pure-science', label: 'Pure Science' },
  { value: 'commerce', label: 'Commerce' },
  { value: 'arts', label: 'Arts' },
];

export const CAREER_ELIGIBILITY: Record<AcademicGroup, Career[]> = {
  'bio-maths': ['Engineering', 'Doctor', 'Lawyer', 'Liberal Arts'],
  'computer-science': ['Engineering', 'Lawyer', 'Liberal Arts'],
  'pure-science': ['Doctor', 'Lawyer', 'Liberal Arts'],
  'commerce': ['Lawyer', 'Liberal Arts'],
  'arts': ['Lawyer', 'Liberal Arts'],
};

export const SUBJECTS_BY_GROUP: Record<AcademicGroup, string[]> = {
  'bio-maths': ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
  'computer-science': ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
  'pure-science': ['Physics', 'Chemistry', 'Biology', 'Environmental Science'],
  'commerce': ['Accountancy', 'Business Studies', 'Economics', 'Mathematics'],
  'arts': ['History', 'Political Science', 'Sociology', 'Psychology'],
};

export const CAREER_SKILL_PROFILES: Record<Career, Record<string, number>> = {
  'Engineering': { logical: 0.9, analytical: 0.85, problem_solving: 0.9, math: 0.95, creativity: 0.6, communication: 0.5 },
  'Doctor': { logical: 0.7, analytical: 0.8, problem_solving: 0.75, biology: 0.95, communication: 0.8, empathy: 0.9 },
  'Lawyer': { logical: 0.8, analytical: 0.85, communication: 0.95, creativity: 0.7, problem_solving: 0.7, persuasion: 0.9 },
  'Liberal Arts': { creativity: 0.95, communication: 0.9, analytical: 0.6, problem_solving: 0.5, empathy: 0.8, expression: 0.9 },
};

export interface UserProfile {
  name: string;
  email: string;
  academicGroup: AcademicGroup;
  interestedCareer: Career;
}

export interface AssessmentScores {
  logical: number;
  analytical: number;
  problemSolving: number;
  communication: number;
  creativity: number;
  personality: number;
  interestAlignment: number;
}

export interface RIASECResult {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
  top_type: string;
}

export interface CareerPrediction {
  career: Career;
  probability: number;
}

export function predictCareers(
  scores: AssessmentScores,
  group: AcademicGroup
): CareerPrediction[] {
  const eligible = CAREER_ELIGIBILITY[group];
  
  const weights: Record<Career, (s: AssessmentScores) => number> = {
    'Engineering': (s) => s.logical * 0.3 + s.analytical * 0.25 + s.problemSolving * 0.25 + s.creativity * 0.1 + s.interestAlignment * 0.1,
    'Doctor': (s) => s.analytical * 0.25 + s.problemSolving * 0.2 + s.communication * 0.2 + s.personality * 0.15 + s.interestAlignment * 0.2,
    'Lawyer': (s) => s.logical * 0.2 + s.analytical * 0.2 + s.communication * 0.3 + s.creativity * 0.1 + s.interestAlignment * 0.2,
    'Liberal Arts': (s) => s.creativity * 0.3 + s.communication * 0.25 + s.personality * 0.2 + s.interestAlignment * 0.25,
  };

  const rawScores = eligible.map(career => ({
    career,
    raw: weights[career](scores) + Math.random() * 0.05,
  }));

  const total = rawScores.reduce((sum, s) => sum + s.raw, 0);
  
  return rawScores
    .map(s => ({ career: s.career, probability: Math.round((s.raw / total) * 100) }))
    .sort((a, b) => b.probability - a.probability);
}

export function calculateSkillGap(
  scores: AssessmentScores,
  career: Career
): { skill: string; current: number; required: number; gap: number }[] {
  const profile = CAREER_SKILL_PROFILES[career];
  const studentSkills: Record<string, number> = {
    logical: scores.logical,
    analytical: scores.analytical,
    problem_solving: scores.problemSolving,
    communication: scores.communication,
    creativity: scores.creativity,
    empathy: scores.personality * 0.8,
    math: (scores.logical + scores.analytical) / 2,
    biology: scores.analytical * 0.7,
    persuasion: (scores.communication + scores.creativity) / 2,
    expression: scores.creativity * 0.9,
  };

  return Object.entries(profile).map(([skill, required]) => {
    const current = studentSkills[skill] ?? 0.5;
    return {
      skill: skill.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase()),
      current: Math.round(current * 100),
      required: Math.round(required * 100),
      gap: Math.max(0, Math.round((required - current) * 100)),
    };
  });
}
