import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Target } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculateSkillGap } from '@/lib/career-data';
import { ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import DashboardLayout from '@/components/DashboardLayout';

export default function SkillGap() {
  const navigate = useNavigate();
  const { user, assessmentScores, predictions, assessmentCompleted, confirmedCareer } = useApp();

  if (!user || !assessmentCompleted) { navigate(user ? '/assessment' : '/register'); return null; }

  const targetCareer = confirmedCareer || predictions![0].career;
  const skillGap = calculateSkillGap(assessmentScores!, targetCareer);

  const radarData = skillGap.map(s => ({ skill: s.skill, current: s.current, required: s.required }));

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <Target className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">Skill Gap Analysis</h1>
              <p className="text-sm text-muted-foreground">Comparing your profile vs {targetCareer} requirements</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Radar */}
            <div className="glass-card glow-border p-6">
              <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Skill Comparison Radar</h3>
              <div className="h-72">
                <ResponsiveContainer>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="hsl(222,30%,18%)" />
                    <PolarAngleAxis dataKey="skill" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 10 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar dataKey="current" stroke="hsl(174,72%,56%)" fill="hsl(174,72%,56%)" fillOpacity={0.3} name="Your Level" />
                    <Radar dataKey="required" stroke="hsl(262,83%,68%)" fill="hsl(262,83%,68%)" fillOpacity={0.15} name="Required" />
                    <Legend wrapperStyle={{ fontSize: 12, color: 'hsl(215,20%,55%)' }} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bar Chart */}
            <div className="glass-card p-6">
              <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Gap Breakdown</h3>
              <div className="h-72">
                <ResponsiveContainer>
                  <BarChart data={skillGap} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,30%,18%)" />
                    <XAxis type="number" domain={[0, 100]} tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                    <YAxis type="category" dataKey="skill" width={90} tick={{ fill: 'hsl(215,20%,55%)', fontSize: 10 }} />
                    <Tooltip contentStyle={{ background: 'hsl(222,47%,9%)', border: '1px solid hsl(222,30%,18%)', borderRadius: '8px', color: 'hsl(210,40%,95%)' }} />
                    <Bar dataKey="current" fill="hsl(174,72%,56%)" name="Your Level" radius={[0, 4, 4, 0]} />
                    <Bar dataKey="required" fill="hsl(262,83%,68%)" name="Required" radius={[0, 4, 4, 0]} opacity={0.5} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Suggestions */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Improvement Recommendations</h3>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {skillGap.filter(s => s.gap > 0).sort((a, b) => b.gap - a.gap).map(s => (
                <div key={s.skill} className="glass-card p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-medium text-foreground">{s.skill}</span>
                    <span className={`text-xs font-semibold ${s.gap > 30 ? 'text-destructive' : s.gap > 15 ? 'text-warning' : 'text-success'}`}>
                      {s.gap}% gap
                    </span>
                  </div>
                  <div className="mb-2 h-2 overflow-hidden rounded-full bg-secondary">
                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${s.current}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {s.gap > 30 ? '⚠️ Priority focus — dedicated practice needed' :
                     s.gap > 15 ? '📈 Moderate gap — regular practice recommended' :
                     '✅ Nearly aligned — maintain trajectory'}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
