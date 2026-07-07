import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FlaskConical, TrendingUp, ArrowRight } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { useApp } from '@/context/AppContext';
import DashboardLayout from '@/components/DashboardLayout';

export default function WhatIfSimulator() {
  const navigate = useNavigate();
  const { user, assessmentScores, assessmentCompleted, predictions } = useApp();
  const [logicalBoost, setLogicalBoost] = useState(0);
  const [studyBoost, setStudyBoost] = useState(0);
  const [mockBoost, setMockBoost] = useState(0);
  const [creativityBoost, setCreativityBoost] = useState(0);

  if (!user || !assessmentCompleted) { navigate(user ? '/assessment' : '/register'); return null; }

  const topCareer = predictions![0];
  const baseProb = topCareer.probability;

  const totalBoost = logicalBoost * 0.3 + studyBoost * 0.15 + mockBoost * 0.35 + creativityBoost * 0.2;
  const newProb = Math.min(98, Math.round(baseProb + totalBoost));
  const delta = newProb - baseProb;

  const scenarios = [
    { label: 'Logical Reasoning', value: logicalBoost, setter: setLogicalBoost, current: Math.round(assessmentScores!.logical * 100) },
    { label: 'Study Hours / Week', value: studyBoost, setter: setStudyBoost, current: 15 },
    { label: 'Mock Test Score', value: mockBoost, setter: setMockBoost, current: Math.round((assessmentScores!.logical + assessmentScores!.analytical) / 2 * 100) },
    { label: 'Creativity', value: creativityBoost, setter: setCreativityBoost, current: Math.round(assessmentScores!.creativity * 100) },
  ];

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <FlaskConical className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">What-If Simulator</h1>
              <p className="text-sm text-muted-foreground">Explore how skill improvements affect your career probability</p>
            </div>
          </div>

          {/* Result card */}
          <motion.div
            className="glass-card glow-border mb-8 p-6 text-center"
            animate={{ scale: delta > 0 ? [1, 1.02, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className="mb-2 text-sm text-muted-foreground">Career: {topCareer.career}</p>
            <div className="flex items-center justify-center gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Current</p>
                <p className="text-3xl font-bold text-foreground">{baseProb}%</p>
              </div>
              <ArrowRight className="h-6 w-6 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Projected</p>
                <p className={`text-3xl font-bold ${delta > 0 ? 'text-success' : 'text-foreground'}`}>{newProb}%</p>
              </div>
            </div>
            {delta > 0 && (
              <p className="mt-3 text-sm text-success">
                <TrendingUp className="mr-1 inline h-4 w-4" />
                +{delta}% improvement in success probability
              </p>
            )}
          </motion.div>

          {/* Sliders */}
          <div className="space-y-6">
            {scenarios.map(s => (
              <div key={s.label} className="glass-card p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{s.label}</span>
                  <span className="text-sm text-primary">+{s.value}%</span>
                </div>
                <Slider
                  value={[s.value]}
                  onValueChange={([v]) => s.setter(v)}
                  max={30}
                  step={1}
                  className="mb-2"
                />
                <p className="text-xs text-muted-foreground">
                  Current: {s.current}% → If improved by {s.value}%: {Math.min(100, s.current + s.value)}%
                </p>
              </div>
            ))}
          </div>

          {/* Example insight */}
          {delta > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 rounded-lg border border-primary/30 bg-primary/5 p-4"
            >
              <p className="text-sm text-foreground">
                💡 <strong>Insight:</strong> If {scenarios.filter(s => s.value > 0).map(s => `${s.label.toLowerCase()} improves by ${s.value}%`).join(' and ')}, your {topCareer.career} success probability increases from {baseProb}% to {newProb}%.
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
