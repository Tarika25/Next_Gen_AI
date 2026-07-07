import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useApp } from '@/context/AppContext';
import { RIASEC_QUESTIONS, computeRIASECScores, getTopRIASECType } from '@/lib/assessment-data';
import { predictCareers, AssessmentScores } from '@/lib/career-data';
import ParticleBackground from '@/components/ParticleBackground';
import { toast } from 'sonner';

function riasecToAssessmentScores(riasec: { R: number; I: number; A: number; S: number; E: number; C: number }): AssessmentScores {
  // Normalize each RIASEC score from 3-15 range to 0-1
  const norm = (v: number) => Math.max(0, Math.min(1, (v - 3) / 12));
  return {
    logical: norm((riasec.I + riasec.R) / 2),
    analytical: norm((riasec.I + riasec.C) / 2),
    problemSolving: norm((riasec.R + riasec.I) / 2),
    communication: norm((riasec.S + riasec.E) / 2),
    creativity: norm((riasec.A + riasec.I) / 2),
    personality: norm((riasec.S + riasec.E) / 2),
    interestAlignment: norm(Math.max(riasec.R, riasec.I, riasec.A, riasec.S, riasec.E, riasec.C)),
  };
}

export default function Assessment() {
  const navigate = useNavigate();
  const { user, setAssessmentResults } = useApp();
  const [phase, setPhase] = useState<'intro' | 'questions' | 'processing'>('intro');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  if (!user) {
    navigate('/register');
    return null;
  }

  const totalSteps = RIASEC_QUESTIONS.length;
  const progress = phase === 'intro' ? 0 : phase === 'processing' ? 100 : ((currentQ) / totalSteps) * 100;

  const handleAnswer = (rating: number) => {
    const qId = RIASEC_QUESTIONS[currentQ].id;
    setAnswers(prev => ({ ...prev, [qId]: rating }));
    if (currentQ < totalSteps - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      processResults({ ...answers, [qId]: rating });
    }
  };

  const processResults = (finalAnswers: Record<number, number>) => {
    setPhase('processing');

    const riasecScores = computeRIASECScores(finalAnswers);
    const topType = getTopRIASECType(riasecScores);
    const scores = riasecToAssessmentScores(riasecScores);
    const predictions = predictCareers(scores, user.academicGroup);

    setTimeout(() => {
      setAssessmentResults(scores, predictions, riasecScores, topType);
      toast.success('RIASEC Assessment completed! View your results.');
      navigate('/dashboard');
    }, 2500);
  };

  const currentQuestion = RIASEC_QUESTIONS[currentQ];

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4 py-8">
      <ParticleBackground />
      <div className="grid-bg fixed inset-0 z-0" />

      <div className="relative z-10 w-full max-w-2xl">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-primary" />
            <span className="font-display text-lg font-bold text-foreground">RIASEC Assessment</span>
          </div>
          {phase === 'questions' && (
            <span className="text-sm text-muted-foreground">
              {currentQ + 1} / {totalSteps}
            </span>
          )}
        </div>

        {phase !== 'intro' && <Progress value={progress} className="mb-6 h-2" />}

        <AnimatePresence mode="wait">
          {phase === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass-card glow-border p-8 text-center"
            >
              <Brain className="mx-auto mb-4 h-16 w-16 text-primary animate-pulse-glow" />
              <h2 className="mb-3 font-display text-3xl font-bold text-foreground">Holland's RIASEC Assessment</h2>
              <p className="mb-2 text-muted-foreground">This assessment measures your personality across 6 dimensions:</p>
              <div className="mb-6 grid grid-cols-2 gap-2 text-left">
                {[
                  ['R', 'Realistic', 'Hands-on, practical'],
                  ['I', 'Investigative', 'Analytical, curious'],
                  ['A', 'Artistic', 'Creative, expressive'],
                  ['S', 'Social', 'Helping, teaching'],
                  ['E', 'Enterprising', 'Leading, persuading'],
                  ['C', 'Conventional', 'Organized, detail-oriented'],
                ].map(([code, label, desc]) => (
                  <div key={code} className="glass-card p-3">
                    <p className="font-semibold text-foreground">
                      <span className="text-primary">{code}</span> — {label}
                    </p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                ))}
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                {totalSteps} statements · Rate each 1 (Strongly Disagree) to 5 (Strongly Agree)
              </p>
              <Button size="lg" className="gap-2" onClick={() => setPhase('questions')}>
                Begin Assessment <ChevronRight className="h-4 w-4" />
              </Button>
            </motion.div>
          )}

          {phase === 'questions' && (
            <motion.div
              key={`q-${currentQ}`}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="glass-card glow-border p-8"
            >
              <div className="mb-2 text-xs font-medium uppercase tracking-wider text-primary">
                Question {currentQ + 1} of {totalSteps}
              </div>
              <h3 className="mb-8 font-display text-xl font-semibold text-foreground">
                {currentQuestion.question}
              </h3>
              <div className="mb-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>Strongly Disagree</span>
                <span>Strongly Agree</span>
              </div>
              <div className="flex justify-between gap-3">
                {[1, 2, 3, 4, 5].map(rating => (
                  <button
                    key={rating}
                    onClick={() => handleAnswer(rating)}
                    className="glass-card flex h-16 w-16 flex-col items-center justify-center rounded-xl text-foreground transition-all hover:border-primary/50 hover:bg-primary/10"
                  >
                    <span className="text-2xl font-bold">{rating}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {phase === 'processing' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card glow-border p-12 text-center"
            >
              <div className="mx-auto mb-6 h-20 w-20 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
              <h3 className="mb-2 font-display text-2xl font-bold text-foreground">Analyzing Your RIASEC Profile</h3>
              <p className="text-muted-foreground">Computing your personality dimensions and career matches...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
