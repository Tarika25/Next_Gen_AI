import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, AreaChart, Area } from 'recharts';
import DashboardLayout from '@/components/DashboardLayout';

export default function PredictiveAnalytics() {
  const navigate = useNavigate();
  const { user, weeklyLogs, assessmentScores, assessmentCompleted, predictions } = useApp();

  if (!user || !assessmentCompleted) { navigate(user ? '/assessment' : '/register'); return null; }

  const overallReadiness = Math.round(
    (assessmentScores!.logical + assessmentScores!.analytical + assessmentScores!.problemSolving +
     assessmentScores!.communication + assessmentScores!.creativity + assessmentScores!.personality) / 6 * 100
  );

  // Generate predictive data from weekly logs or baseline
  const hasLogs = weeklyLogs.length > 0;
  const avgMock = hasLogs ? weeklyLogs.reduce((a, l) => a + l.mockTestScore, 0) / weeklyLogs.length : overallReadiness;
  const avgStudy = hasLogs ? weeklyLogs.reduce((a, l) => a + l.studyHours, 0) / weeklyLogs.length : 15;

  const examSuccessProbability = Math.min(95, Math.round(avgMock * 0.6 + avgStudy * 0.8 + overallReadiness * 0.2));
  const preparednessScore = Math.min(100, Math.round(avgMock * 0.5 + avgStudy * 1.2));

  const riskLevel = examSuccessProbability > 75 ? 'Low' : examSuccessProbability > 50 ? 'Medium' : 'High';

  // Projection data (12 weeks)
  const projectionData = Array.from({ length: 12 }, (_, i) => {
    const weekNum = i + 1;
    const base = hasLogs && i < weeklyLogs.length ? weeklyLogs[i].mockTestScore : avgMock;
    const growth = Math.min(100, base + (i * 2.5) + Math.random() * 5);
    const readiness = Math.min(100, overallReadiness + (i * 3) + Math.random() * 3);
    return { week: `W${weekNum}`, score: Math.round(growth), readiness: Math.round(readiness) };
  });

  const chartStyle = { background: 'hsl(222,47%,9%)', border: '1px solid hsl(222,30%,18%)', borderRadius: '8px', color: 'hsl(210,40%,95%)' };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">Predictive Analytics</h1>
              <p className="text-sm text-muted-foreground">Performance predictions based on your data</p>
            </div>
          </div>

          {/* KPIs */}
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <div className="glass-card p-5">
              <div className="mb-2 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                <span className="text-sm text-muted-foreground">Exam Success Probability</span>
              </div>
              <p className="text-3xl font-bold text-foreground">{examSuccessProbability}%</p>
            </div>
            <div className="glass-card p-5">
              <div className="mb-2 flex items-center gap-2">
                <Clock className="h-5 w-5 text-warning" />
                <span className="text-sm text-muted-foreground">Preparation Readiness</span>
              </div>
              <p className="text-3xl font-bold text-foreground">{preparednessScore}%</p>
            </div>
            <div className="glass-card p-5">
              <div className="mb-2 flex items-center gap-2">
                <AlertTriangle className={`h-5 w-5 ${riskLevel === 'High' ? 'text-destructive' : riskLevel === 'Medium' ? 'text-warning' : 'text-success'}`} />
                <span className="text-sm text-muted-foreground">Risk Level</span>
              </div>
              <p className={`text-3xl font-bold ${riskLevel === 'High' ? 'text-destructive' : riskLevel === 'Medium' ? 'text-warning' : 'text-success'}`}>{riskLevel}</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass-card glow-border p-6">
              <h3 className="mb-4 font-display text-sm font-semibold text-foreground">Performance Growth Trend</h3>
              <div className="h-64">
                <ResponsiveContainer>
                  <AreaChart data={projectionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,30%,18%)" />
                    <XAxis dataKey="week" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <Tooltip contentStyle={chartStyle} />
                    <Area type="monotone" dataKey="score" stroke="hsl(174,72%,56%)" fill="hsl(174,72%,56%)" fillOpacity={0.15} name="Predicted Score" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="mb-4 font-display text-sm font-semibold text-foreground">Readiness Progression</h3>
              <div className="h-64">
                <ResponsiveContainer>
                  <LineChart data={projectionData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,30%,18%)" />
                    <XAxis dataKey="week" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <Tooltip contentStyle={chartStyle} />
                    <Line type="monotone" dataKey="readiness" stroke="hsl(262,83%,68%)" name="Readiness %" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
