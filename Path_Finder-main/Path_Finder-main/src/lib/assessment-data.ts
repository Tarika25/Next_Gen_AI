export type RIASECType = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface RIASECQuestion {
  id: number;
  question: string;
  type: RIASECType;
}

export interface RIASECScores {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
}

// 18 RIASEC questions: 3 per type, mapped as R→q1,q7,q13 I→q2,q8,q14 etc.
export const RIASEC_QUESTIONS: RIASECQuestion[] = [
  // q1 - R
  { id: 1, question: "I enjoy working with tools, machines, or building things with my hands.", type: 'R' },
  // q2 - I
  { id: 2, question: "I like analyzing data and solving complex intellectual problems.", type: 'I' },
  // q3 - A
  { id: 3, question: "I enjoy creative activities like painting, writing, or designing.", type: 'A' },
  // q4 - S
  { id: 4, question: "I like helping, teaching, or counseling others.", type: 'S' },
  // q5 - E
  { id: 5, question: "I enjoy leading teams and making business decisions.", type: 'E' },
  // q6 - C
  { id: 6, question: "I prefer working with structured data, records, and organized systems.", type: 'C' },
  // q7 - R
  { id: 7, question: "I am good at repairing or assembling physical objects.", type: 'R' },
  // q8 - I
  { id: 8, question: "I enjoy conducting experiments and researching scientific topics.", type: 'I' },
  // q9 - A
  { id: 9, question: "I express myself well through music, art, or creative storytelling.", type: 'A' },
  // q10 - S
  { id: 10, question: "I am patient and enjoy mentoring or guiding people.", type: 'S' },
  // q11 - E
  { id: 11, question: "I am comfortable persuading others and negotiating deals.", type: 'E' },
  // q12 - C
  { id: 12, question: "I pay close attention to detail and like following set procedures.", type: 'C' },
  // q13 - R
  { id: 13, question: "I enjoy outdoor physical activities or hands-on projects.", type: 'R' },
  // q14 - I
  { id: 14, question: "I am curious about how things work and enjoy investigating.", type: 'I' },
  // q15 - A
  { id: 15, question: "I value originality and prefer unconventional ways of thinking.", type: 'A' },
  // q16 - S
  { id: 16, question: "I find it fulfilling to volunteer or work in community service.", type: 'S' },
  // q17 - E
  { id: 17, question: "I enjoy setting goals, taking initiative, and managing projects.", type: 'E' },
  // q18 - C
  { id: 18, question: "I am good at organizing information and maintaining accurate records.", type: 'C' },
];

export const RIASEC_TYPE_LABELS: Record<RIASECType, string> = {
  R: 'Realistic',
  I: 'Investigative',
  A: 'Artistic',
  S: 'Social',
  E: 'Enterprising',
  C: 'Conventional',
};

export function computeRIASECScores(answers: Record<number, number>): RIASECScores {
  const scores: RIASECScores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  RIASEC_QUESTIONS.forEach((q) => {
    scores[q.type] += answers[q.id] ?? 3;
  });
  return scores;
}

export function getTopRIASECType(scores: RIASECScores): RIASECType {
  return (Object.entries(scores) as [RIASECType, number][])
    .sort((a, b) => b[1] - a[1])[0][0];
}
