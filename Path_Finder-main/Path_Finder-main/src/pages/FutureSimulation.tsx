import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Briefcase, Heart, Shield, DollarSign, TrendingUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, LineChart, Line } from 'recharts';
import DashboardLayout from '@/components/DashboardLayout';

export default function FutureSimulation() {
  const navigate = useNavigate();
  const { user, assessmentScores, assessmentCompleted, predictions, confirmedCareer, weeklyLogs } = useApp();

  if (!user || !assessmentCompleted) { navigate(user ? '/assessment' : '/register'); return null; }

  const career = confirmedCareer || predictions![0].career;
  const topProb = predictions!.find(p => p.career === career)?.probability || 70;
  const overallReadiness = Math.round(
    (assessmentScores!.logical + assessmentScores!.analytical + assessmentScores!.problemSolving +
     assessmentScores!.communication + assessmentScores!.creativity + assessmentScores!.personality) / 6 * 100
  );

  const avgMock = weeklyLogs.length > 0
    ? weeklyLogs.reduce((a, l) => a + l.mockTestScore, 0) / weeklyLogs.length
    : overallReadiness;

  // 12-month simulation
  const months = Array.from({ length: 12 }, (_, i) => {
    const month = i + 1;
    const skillGrowth = Math.min(100, overallReadiness + month * 4 + Math.random() * 3);
    const stress = Math.min(80, 20 + month * 3 + (month > 8 ? 10 : 0) - Math.random() * 5);
    const burnoutRisk = Math.min(60, stress * 0.5 + (month > 9 ? 15 : 0));
    const stability = Math.min(95, topProb * 0.8 + month * 2 + Math.random() * 2);
    return {
      month: `M${month}`,
      skillGrowth: Math.round(skillGrowth),
      stress: Math.round(stress),
      burnoutRisk: Math.round(burnoutRisk),
      stability: Math.round(stability),
    };
  });

  const incomeRanges: Record<string, string> = {
    Engineering: '₹4-15 LPA',
    Doctor: '₹6-12 LPA',
    Lawyer: '₹3-8 LPA',
    'Liberal Arts': '₹3-10 LPA',
  };

  const jobRoles: Record<string, string> = {
    Engineering: 'Junior Software Engineer / Graduate Trainee',
    Doctor: 'Resident Doctor / Medical Intern',
    Lawyer: 'Associate Lawyer / Legal Trainee',
    'Liberal Arts': 'Content Analyst / Junior Researcher',
  };

  const chartStyle = { background: 'hsl(222,47%,9%)', border: '1px solid hsl(222,30%,18%)', borderRadius: '8px', color: 'hsl(210,40%,95%)' };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">Future Self Simulation</h1>
              <p className="text-sm text-muted-foreground">12-month career trajectory for {career}</p>
            </div>
          </div>

          {/* KPIs */}
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Briefcase, label: 'Entry-Level Role', value: jobRoles[career] || 'Graduate Trainee', color: 'text-primary' },
              { icon: DollarSign, label: 'Estimated Income', value: incomeRanges[career] || '₹3-10 LPA', color: 'text-success' },
              { icon: Shield, label: 'Career Stability', value: `${months[11].stability}%`, color: 'text-accent' },
              { icon: Heart, label: 'Burnout Risk', value: `${months[11].burnoutRisk}%`, color: months[11].burnoutRisk > 40 ? 'text-destructive' : 'text-warning' },
            ].map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-5">
                <div className="mb-2 flex items-center gap-2">
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                  <span className="text-xs text-muted-foreground">{stat.label}</span>
                </div>
                <p className="text-lg font-bold text-foreground">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="glass-card glow-border p-6">
              <h3 className="mb-4 font-display text-sm font-semibold text-foreground">Skill Growth & Stability</h3>
              <div className="h-64">
                <ResponsiveContainer>
                  <AreaChart data={months}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,30%,18%)" />
                    <XAxis dataKey="month" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <Tooltip contentStyle={chartStyle} />
                    <Area type="monotone" dataKey="skillGrowth" stroke="hsl(174,72%,56%)" fill="hsl(174,72%,56%)" fillOpacity={0.15} name="Skill Growth" strokeWidth={2} />
                    <Area type="monotone" dataKey="stability" stroke="hsl(150,60%,50%)" fill="hsl(150,60%,50%)" fillOpacity={0.1} name="Career Stability" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="mb-4 font-display text-sm font-semibold text-foreground">Stress & Burnout Risk</h3>
              <div className="h-64">
                <ResponsiveContainer>
                  <LineChart data={months}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,30%,18%)" />
                    <XAxis dataKey="month" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <YAxis domain={[0, 100]} tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <Tooltip contentStyle={chartStyle} />
                    <Line type="monotone" dataKey="stress" stroke="hsl(38,92%,60%)" name="Stress Level" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="burnoutRisk" stroke="hsl(0,84%,60%)" name="Burnout Risk" strokeWidth={2} dot={{ r: 3 }} />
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
