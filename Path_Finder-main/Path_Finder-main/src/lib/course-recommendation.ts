export interface RIASECScores {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
}

export interface SkillLevels {
  python: number;
  maths: number;
  communication: number;
}

export interface CourseRecommendation {
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  top_riasec: string;
  riasec_label: string;
  recommended_courses: { name: string; platform: string; icon: string }[];
  skill_gaps: { skill: string; current: number; gap: number }[];
}

const RIASEC_LABELS: Record<string, string> = {
  R: 'Realistic – Hands-on',
  I: 'Investigative – Analytical',
  A: 'Artistic – Creative',
  S: 'Social – Teaching/Communication',
  E: 'Enterprising – Business/Leadership',
  C: 'Conventional – Structured/Tools',
};

function getLevel(avgGap: number): 'Beginner' | 'Intermediate' | 'Advanced' {
  if (avgGap >= 5) return 'Beginner';
  if (avgGap >= 3) return 'Intermediate';
  return 'Advanced';
}

function getTopRIASEC(scores: RIASECScores): string {
  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
}

const COURSE_DB: Record<string, Record<string, Record<string, { name: string; platform: string; icon: string }[]>>> = {
  Engineering: {
    Beginner: {
      I: [
        { name: 'Python Basics for Engineers', platform: 'Coursera', icon: '🐍' },
        { name: 'Mathematics for Engineers', platform: 'Khan Academy', icon: '📐' },
        { name: 'Intro to Data Science', platform: 'edX', icon: '📊' },
        { name: 'Fundamentals of Programming', platform: 'Udemy', icon: '💻' },
      ],
      R: [
        { name: 'Hands-on Arduino Projects', platform: 'Udemy', icon: '🔧' },
        { name: 'Basic Electronics Lab', platform: 'Coursera', icon: '⚡' },
        { name: 'Mechanical Design Basics', platform: 'Skillshare', icon: '🏗️' },
        { name: 'Workshop Safety & Tools', platform: 'YouTube', icon: '🛠️' },
      ],
      A: [
        { name: 'Creative Engineering Design', platform: 'Coursera', icon: '🎨' },
        { name: 'UI/UX Design Fundamentals', platform: 'Udemy', icon: '✨' },
        { name: 'CAD Modeling for Beginners', platform: 'Skillshare', icon: '📏' },
      ],
      S: [
        { name: 'Technical Communication', platform: 'Coursera', icon: '🗣️' },
        { name: 'Team Collaboration in Engineering', platform: 'LinkedIn Learning', icon: '🤝' },
        { name: 'Presentation Skills for STEM', platform: 'Udemy', icon: '📢' },
      ],
      E: [
        { name: 'Engineering Project Management', platform: 'Coursera', icon: '📋' },
        { name: 'Startup Engineering', platform: 'Udemy', icon: '🚀' },
        { name: 'Leadership for Engineers', platform: 'LinkedIn Learning', icon: '👔' },
      ],
      C: [
        { name: 'Excel for Engineers', platform: 'Udemy', icon: '📊' },
        { name: 'Data Organization & SQL', platform: 'Khan Academy', icon: '🗄️' },
        { name: 'Technical Documentation', platform: 'Coursera', icon: '📝' },
      ],
    },
    Intermediate: {
      I: [
        { name: 'Python for Data Science', platform: 'Coursera', icon: '🐍' },
        { name: 'Data Structures & Algorithms', platform: 'Udemy', icon: '🧮' },
        { name: 'Statistics & Probability', platform: 'Khan Academy', icon: '📈' },
        { name: 'Machine Learning Foundations', platform: 'Coursera', icon: '🤖' },
      ],
      R: [
        { name: 'Robotics & IoT Projects', platform: 'Udemy', icon: '🤖' },
        { name: 'PCB Design & Fabrication', platform: 'Coursera', icon: '🔌' },
        { name: '3D Printing & Prototyping', platform: 'Skillshare', icon: '🖨️' },
      ],
      default: [
        { name: 'Intermediate Python', platform: 'Coursera', icon: '🐍' },
        { name: 'Linear Algebra', platform: 'Khan Academy', icon: '📐' },
        { name: 'Problem Solving Techniques', platform: 'Udemy', icon: '🧩' },
      ],
    },
    Advanced: {
      I: [
        { name: 'Deep Learning Specialization', platform: 'Coursera', icon: '🧠' },
        { name: 'Advanced Algorithms', platform: 'MIT OCW', icon: '⚙️' },
        { name: 'Research Methods in Engineering', platform: 'edX', icon: '🔬' },
      ],
      default: [
        { name: 'Advanced Engineering Mathematics', platform: 'MIT OCW', icon: '📐' },
        { name: 'System Design & Architecture', platform: 'Udemy', icon: '🏛️' },
        { name: 'Open Source Contributions', platform: 'GitHub', icon: '💡' },
      ],
    },
  },
  Doctor: {
    Beginner: {
      I: [
        { name: 'Biology Fundamentals', platform: 'Khan Academy', icon: '🧬' },
        { name: 'Chemistry for Medicine', platform: 'Coursera', icon: '⚗️' },
        { name: 'Human Anatomy Basics', platform: 'edX', icon: '🫀' },
        { name: 'Medical Terminology', platform: 'Udemy', icon: '📚' },
      ],
      S: [
        { name: 'Patient Communication Skills', platform: 'Coursera', icon: '🗣️' },
        { name: 'Empathy in Healthcare', platform: 'edX', icon: '❤️' },
        { name: 'Community Health Basics', platform: 'Udemy', icon: '🏥' },
      ],
      default: [
        { name: 'Pre-Med Preparation', platform: 'Khan Academy', icon: '📖' },
        { name: 'NEET Biology Crash Course', platform: 'Udemy', icon: '🧬' },
        { name: 'Medical Ethics Introduction', platform: 'Coursera', icon: '⚖️' },
      ],
    },
    Intermediate: {
      default: [
        { name: 'Physiology & Pathology', platform: 'Coursera', icon: '🫁' },
        { name: 'Clinical Reasoning Skills', platform: 'edX', icon: '🔍' },
        { name: 'Pharmacology Basics', platform: 'Khan Academy', icon: '💊' },
        { name: 'Medical Research Methods', platform: 'Coursera', icon: '🔬' },
      ],
    },
    Advanced: {
      default: [
        { name: 'Advanced Clinical Practice', platform: 'Coursera', icon: '🏥' },
        { name: 'Surgical Techniques Overview', platform: 'edX', icon: '🩺' },
        { name: 'Medical Leadership', platform: 'LinkedIn Learning', icon: '👔' },
      ],
    },
  },
  Lawyer: {
    Beginner: {
      E: [
        { name: 'Introduction to Law', platform: 'Coursera', icon: '⚖️' },
        { name: 'Legal Writing Fundamentals', platform: 'edX', icon: '✍️' },
        { name: 'Public Speaking for Lawyers', platform: 'Udemy', icon: '🎤' },
        { name: 'Debate & Argumentation', platform: 'Skillshare', icon: '🗣️' },
      ],
      S: [
        { name: 'Human Rights Law Basics', platform: 'Coursera', icon: '🕊️' },
        { name: 'Community Legal Aid', platform: 'edX', icon: '🤝' },
        { name: 'Conflict Resolution', platform: 'Udemy', icon: '☮️' },
      ],
      default: [
        { name: 'Legal System Overview', platform: 'Khan Academy', icon: '📜' },
        { name: 'Constitutional Law Basics', platform: 'Coursera', icon: '🏛️' },
        { name: 'Critical Thinking for Law', platform: 'Udemy', icon: '🧠' },
      ],
    },
    Intermediate: {
      default: [
        { name: 'Contract Law', platform: 'Coursera', icon: '📄' },
        { name: 'Criminal Law & Procedure', platform: 'edX', icon: '🔍' },
        { name: 'Legal Research Methods', platform: 'Udemy', icon: '📚' },
        { name: 'Moot Court Preparation', platform: 'Skillshare', icon: '🎓' },
      ],
    },
    Advanced: {
      default: [
        { name: 'International Law', platform: 'Coursera', icon: '🌍' },
        { name: 'Corporate Law Practice', platform: 'edX', icon: '🏢' },
        { name: 'Legal Tech & Innovation', platform: 'Udemy', icon: '💻' },
      ],
    },
  },
  'Liberal Arts': {
    Beginner: {
      A: [
        { name: 'Creative Writing Workshop', platform: 'Coursera', icon: '✍️' },
        { name: 'Art History Fundamentals', platform: 'Khan Academy', icon: '🎨' },
        { name: 'Photography Basics', platform: 'Skillshare', icon: '📷' },
        { name: 'Music Theory Introduction', platform: 'Udemy', icon: '🎵' },
      ],
      S: [
        { name: 'Social Psychology', platform: 'Coursera', icon: '🧠' },
        { name: 'Teaching Methods', platform: 'edX', icon: '📚' },
        { name: 'Community Development', platform: 'Udemy', icon: '🤝' },
      ],
      default: [
        { name: 'Introduction to Philosophy', platform: 'Coursera', icon: '📖' },
        { name: 'World Literature', platform: 'edX', icon: '📚' },
        { name: 'Communication Skills', platform: 'Udemy', icon: '🗣️' },
      ],
    },
    Intermediate: {
      default: [
        { name: 'Advanced Writing & Rhetoric', platform: 'Coursera', icon: '✍️' },
        { name: 'Cultural Studies', platform: 'edX', icon: '🌍' },
        { name: 'Digital Media & Society', platform: 'Udemy', icon: '📱' },
        { name: 'Research Methodology', platform: 'Coursera', icon: '🔬' },
      ],
    },
    Advanced: {
      default: [
        { name: 'Graduate-level Thesis Writing', platform: 'Coursera', icon: '📝' },
        { name: 'Policy Analysis & Advocacy', platform: 'edX', icon: '📋' },
        { name: 'Portfolio & Personal Branding', platform: 'LinkedIn Learning', icon: '🌟' },
      ],
    },
  },
};

export function recommendCourses(
  career: string,
  riasec: RIASECScores,
  skills: SkillLevels
): CourseRecommendation {
  const gaps = {
    python: 10 - skills.python,
    maths: 10 - skills.maths,
    communication: 10 - skills.communication,
  };
  const avgGap = (gaps.python + gaps.maths + gaps.communication) / 3;
  const level = getLevel(avgGap);
  const topType = getTopRIASEC(riasec);

  const careerCourses = COURSE_DB[career] || COURSE_DB['Engineering'];
  const levelCourses = careerCourses[level] || careerCourses['Beginner'];
  const courses = levelCourses[topType] || levelCourses['default'] || [
    { name: 'Career Development Essentials', platform: 'Coursera', icon: '🎯' },
    { name: 'Critical Thinking Skills', platform: 'Udemy', icon: '🧠' },
    { name: 'Professional Communication', platform: 'LinkedIn Learning', icon: '🗣️' },
  ];

  return {
    level,
    top_riasec: topType,
    riasec_label: RIASEC_LABELS[topType] || topType,
    recommended_courses: courses,
    skill_gaps: [
      { skill: 'Python', current: skills.python, gap: gaps.python },
      { skill: 'Maths', current: skills.maths, gap: gaps.maths },
      { skill: 'Communication', current: skills.communication, gap: gaps.communication },
    ],
  };
}
