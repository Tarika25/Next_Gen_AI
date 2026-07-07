import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Users, MessageSquare, Target, BarChart3, Sparkles, FlaskConical, CheckSquare, Award, Zap, TrendingUp, BookOpen } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { calculateSkillGap } from '@/lib/career-data';
import { PieChart, Pie, Cell, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import DashboardLayout from '@/components/DashboardLayout';

const COLORS = ['hsl(174,72%,56%)', 'hsl(262,83%,68%)', 'hsl(38,92%,60%)', 'hsl(150,60%,50%)'];

const quickLinks = [
  { path: '/academic-marks', label: 'Add Academic Marks', icon: GraduationCap, desc: 'Enter 12th grade subject marks' },
  { path: '/expert-booking', label: 'Book Expert Meeting', icon: Users, desc: 'Consult career professionals' },
  { path: '/chatbot', label: 'AI Career Chatbot', icon: MessageSquare, desc: 'Ask career questions' },
  { path: '/skill-gap', label: 'Skill Gap Analysis', icon: Target, desc: 'Identify improvement areas' },
  { path: '/weekly-progress', label: 'Weekly Progress', icon: BarChart3, desc: 'Track study & preparation' },
  { path: '/future-simulation', label: 'Future Simulation', icon: Sparkles, desc: 'Simulate career trajectory' },
  { path: '/what-if', label: 'What-If Simulator', icon: FlaskConical, desc: 'Explore skill scenarios' },
  { path: '/career-selection', label: 'Confirm Career', icon: CheckSquare, desc: 'Lock your career choice' },
  { path: '/course-recommendation', label: 'Course Recommendations', icon: BookOpen, desc: 'AI-powered course suggestions' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { user, predictions, assessmentScores, assessmentCompleted } = useApp();

  if (!user || !assessmentCompleted) {
    navigate(user ? '/assessment' : '/register');
    return null;
  }

  const topCareer = predictions![0];
  const skillGap = calculateSkillGap(assessmentScores!, topCareer.career);

  const radarData = [
    { skill: 'Logical', value: Math.round(assessmentScores!.logical * 100) },
    { skill: 'Analytical', value: Math.round(assessmentScores!.analytical * 100) },
    { skill: 'Problem Solving', value: Math.round(assessmentScores!.problemSolving * 100) },
    { skill: 'Communication', value: Math.round(assessmentScores!.communication * 100) },
    { skill: 'Creativity', value: Math.round(assessmentScores!.creativity * 100) },
    { skill: 'Personality', value: Math.round(assessmentScores!.personality * 100) },
  ];

  const overallReadiness = Math.round(
    (assessmentScores!.logical + assessmentScores!.analytical + assessmentScores!.problemSolving +
     assessmentScores!.communication + assessmentScores!.creativity + assessmentScores!.personality) / 6 * 100
  );

  const avgGap = Math.round(skillGap.reduce((a, s) => a + s.gap, 0) / skillGap.length);

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="mb-2 font-display text-3xl font-bold text-foreground">Your Career Dashboard</h1>
          <p className="mb-8 text-muted-foreground">AI-powered insights based on your assessment</p>
        </motion.div>

        {/* Stat Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Award, label: 'Top Career Match', value: topCareer.career, sub: `${topCareer.probability}% match`, color: 'text-primary' },
            { icon: Zap, label: 'Overall Readiness', value: `${overallReadiness}%`, sub: overallReadiness > 70 ? 'Strong profile' : 'Room to grow', color: 'text-success' },
            { icon: Target, label: 'Avg Skill Gap', value: `${avgGap}%`, sub: avgGap < 20 ? 'Well aligned' : 'Focus areas needed', color: 'text-warning' },
            { icon: TrendingUp, label: 'Eligible Careers', value: `${predictions!.length}`, sub: `For ${user.academicGroup}`, color: 'text-accent' },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 * i }} className="glass-card p-5">
              <div className="mb-3 flex items-center gap-2">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Career Predictions Pie */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass-card p-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Career Prediction</h3>
            <div className="flex items-center gap-4">
              <div className="h-52 w-52">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie data={predictions!} dataKey="probability" nameKey="career" cx="50%" cy="50%" innerRadius={45} outerRadius={80} paddingAngle={3}>
                      {predictions!.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex-1 space-y-2">
                {predictions!.map((p, i) => (
                  <div key={p.career} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                      <span className="text-sm text-foreground">{p.career}</span>
                    </div>
                    <span className="font-mono text-sm font-semibold text-foreground">{p.probability}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Skills Radar */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass-card p-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-foreground">Skill Profile</h3>
            <div className="h-64">
              <ResponsiveContainer>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(222,30%,18%)" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar dataKey="value" stroke="hsl(174,72%,56%)" fill="hsl(174,72%,56%)" fillOpacity={0.2} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Quick Navigation */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-8">
          <h2 className="mb-4 font-display text-xl font-semibold text-foreground">Explore Modules</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((link, i) => (
              <motion.button
                key={link.path}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                onClick={() => navigate(link.path)}
                className="glass-card glow-border p-5 text-left transition-all hover:bg-primary/5"
              >
                <link.icon className="mb-3 h-8 w-8 text-primary" />
                <h4 className="mb-1 font-display text-sm font-semibold text-foreground">{link.label}</h4>
                <p className="text-xs text-muted-foreground">{link.desc}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
