import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Brain, Target, Sparkles, ExternalLink, BarChart3 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import DashboardLayout from '@/components/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { recommendCourses, RIASECScores, SkillLevels, CourseRecommendation } from '@/lib/course-recommendation';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const RIASEC_LABELS: Record<string, string> = {
  R: 'Realistic', I: 'Investigative', A: 'Artistic',
  S: 'Social', E: 'Enterprising', C: 'Conventional',
};

const CHART_COLORS = ['hsl(174,72%,56%)', 'hsl(262,83%,68%)', 'hsl(38,92%,60%)', 'hsl(150,60%,50%)', 'hsl(340,70%,55%)', 'hsl(200,70%,55%)'];

export default function CourseRecommendationPage() {
  const navigate = useNavigate();
  const { user, assessmentScores, predictions, assessmentCompleted } = useApp();

  const [riasec, setRiasec] = useState<RIASECScores>({
    R: 5, I: 5, A: 5, S: 5, E: 5, C: 5,
  });
  const [skills, setSkills] = useState<SkillLevels>({
    python: 5, maths: 5, communication: 5,
  });
  const [result, setResult] = useState<CourseRecommendation | null>(null);
  const [initialized, setInitialized] = useState(false);

  if (!user || !assessmentCompleted) {
    navigate(user ? '/assessment' : '/register');
    return null;
  }

  if (!initialized && assessmentScores && predictions) {
    const r: RIASECScores = {
      R: Math.round(assessmentScores.problemSolving * 10),
      I: Math.round(assessmentScores.analytical * 10),
      A: Math.round(assessmentScores.creativity * 10),
      S: Math.round(assessmentScores.communication * 10),
      E: Math.round(assessmentScores.personality * 10),
      C: Math.round(assessmentScores.logical * 10),
    };
    const s: SkillLevels = {
      python: Math.round(((assessmentScores.logical + assessmentScores.analytical) / 2) * 10),
      maths: Math.round(((assessmentScores.logical + assessmentScores.problemSolving) / 2) * 10),
      communication: Math.round(assessmentScores.communication * 10),
    };
    setRiasec(r);
    setSkills(s);
    setInitialized(true);
  }

  const topCareer = predictions![0].career;

  const riasecChartData = Object.entries(riasec).map(([key, val]) => ({
    type: RIASEC_LABELS[key],
    score: val,
  }));

  const handleRecommend = () => {
    const rec = recommendCourses(topCareer, riasec, skills);
    setResult(rec);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mb-2 font-display text-3xl font-bold text-foreground flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary" />
            Course Recommendations
          </h1>
          <p className="mb-8 text-muted-foreground">
            Get personalized course suggestions based on your skill gaps and RIASEC personality profile for <span className="font-semibold text-primary">{topCareer}</span>
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Target className="h-5 w-5 text-primary" />
                  Your Skill Levels (1–10)
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {(['python', 'maths', 'communication'] as const).map(skill => (
                  <div key={skill} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize text-foreground">{skill}</span>
                      <Badge variant="secondary">{skills[skill]}/10</Badge>
                    </div>
                    <Slider
                      value={[skills[skill]]}
                      min={1}
                      max={10}
                      step={1}
                      onValueChange={([v]) => setSkills(prev => ({ ...prev, [skill]: v }))}
                      className="w-full"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Brain className="h-5 w-5 text-accent" />
                  RIASEC Profile
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 mb-4">
                  <ResponsiveContainer>
                    <BarChart data={riasecChartData} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,30%,18%)" />
                      <XAxis type="number" domain={[0, 10]} tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                      <YAxis dataKey="type" type="category" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} width={90} />
                      <Tooltip contentStyle={{ background: 'hsl(222,47%,11%)', border: '1px solid hsl(222,30%,18%)', borderRadius: 8 }} />
                      <Bar dataKey="score" radius={[0, 4, 4, 0]}>
                        {riasecChartData.map((_, i) => (
                          <Cell key={i} fill={CHART_COLORS[i]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(riasec).map(([key, val]) => (
                    <div key={key} className="space-y-1">
                      <span className="text-xs text-muted-foreground">{RIASEC_LABELS[key]} ({key})</span>
                      <Slider
                        value={[val]}
                        min={1}
                        max={10}
                        step={1}
                        onValueChange={([v]) => setRiasec(prev => ({ ...prev, [key]: v }))}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 flex justify-center">
          <Button size="lg" onClick={handleRecommend} className="gap-2 px-8">
            <Sparkles className="h-5 w-5" />
            Get Course Recommendations
          </Button>
        </motion.div>

        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <Card className="glass-card border-border/50 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <span className="text-sm text-muted-foreground">Skill Level</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{result.level}</p>
                <p className="text-xs text-muted-foreground">Based on skill gap analysis</p>
              </Card>
              <Card className="glass-card border-border/50 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="h-5 w-5 text-accent" />
                  <span className="text-sm text-muted-foreground">Dominant Type</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{result.top_riasec}</p>
                <p className="text-xs text-muted-foreground">{result.riasec_label}</p>
              </Card>
              <Card className="glass-card border-border/50 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="h-5 w-5 text-success" />
                  <span className="text-sm text-muted-foreground">Courses Found</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{result.recommended_courses.length}</p>
                <p className="text-xs text-muted-foreground">Personalized for you</p>
              </Card>
            </div>

            <Card className="glass-card border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Skill Gap Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {result.skill_gaps.map(sg => (
                    <div key={sg.skill} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-foreground">{sg.skill}</span>
                        <span className="text-muted-foreground">Gap: {sg.gap}/10</span>
                      </div>
                      <div className="h-2 rounded-full bg-secondary overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${sg.current * 10}%`,
                            background: sg.gap <= 2 ? 'hsl(150,60%,50%)' : sg.gap <= 5 ? 'hsl(38,92%,60%)' : 'hsl(340,70%,55%)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div>
              <h2 className="mb-4 font-display text-xl font-semibold text-foreground flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Recommended Courses
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {result.recommended_courses.map((course, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                    <Card className="glass-card glow-border border-border/50 p-5 hover:bg-primary/5 transition-all">
                      <div className="flex items-start gap-4">
                        <span className="text-3xl">{course.icon}</span>
                        <div className="flex-1">
                          <h4 className="font-display text-sm font-semibold text-foreground">{course.name}</h4>
                          <div className="mt-1 flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">{course.platform}</Badge>
                            <Badge variant="secondary" className="text-xs">{result.level}</Badge>
                          </div>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0" />
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
