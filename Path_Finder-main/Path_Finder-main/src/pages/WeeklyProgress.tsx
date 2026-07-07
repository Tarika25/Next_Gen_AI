import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BarChart3, Plus, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp, WeeklyLog } from '@/context/AppContext';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import DashboardLayout from '@/components/DashboardLayout';
import { toast } from 'sonner';

export default function WeeklyProgress() {
  const navigate = useNavigate();
  const { user, weeklyLogs, addWeeklyLog } = useApp();
  const [studyHours, setStudyHours] = useState('');
  const [practiceSessions, setPracticeSessions] = useState('');
  const [mockTestScore, setMockTestScore] = useState('');
  const [effort, setEffort] = useState('');

  if (!user) { navigate('/register'); return null; }

  const handleAdd = () => {
    if (!studyHours || !practiceSessions || !mockTestScore || !effort) { toast.error('Fill all fields'); return; }
    const log: WeeklyLog = {
      id: crypto.randomUUID(),
      week: `Week ${weeklyLogs.length + 1}`,
      studyHours: Number(studyHours),
      practiceSessions: Number(practiceSessions),
      mockTestScore: Number(mockTestScore),
      effort: Number(effort),
      date: new Date().toISOString(),
    };
    addWeeklyLog(log);
    toast.success('Weekly log saved!');
    setStudyHours(''); setPracticeSessions(''); setMockTestScore(''); setEffort('');
  };

  const chartStyle = { background: 'hsl(222,47%,9%)', border: '1px solid hsl(222,30%,18%)', borderRadius: '8px', color: 'hsl(210,40%,95%)' };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <BarChart3 className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">Weekly Progress</h1>
              <p className="text-sm text-muted-foreground">Log and track your preparation</p>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Log Form */}
            <div className="glass-card glow-border p-6">
              <h3 className="mb-4 font-display text-lg font-semibold text-foreground">
                <Plus className="mr-1 inline h-4 w-4" /> Log This Week
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Study Hours</label>
                  <Input type="number" min={0} value={studyHours} onChange={e => setStudyHours(e.target.value)} placeholder="e.g. 25" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Practice Sessions</label>
                  <Input type="number" min={0} value={practiceSessions} onChange={e => setPracticeSessions(e.target.value)} placeholder="e.g. 8" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Mock Test Score (%)</label>
                  <Input type="number" min={0} max={100} value={mockTestScore} onChange={e => setMockTestScore(e.target.value)} placeholder="e.g. 72" />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-muted-foreground">Effort (1-10)</label>
                  <Input type="number" min={1} max={10} value={effort} onChange={e => setEffort(e.target.value)} placeholder="e.g. 7" />
                </div>
                <Button className="w-full" onClick={handleAdd}>Save Log</Button>
              </div>
            </div>

            {/* Charts */}
            <div className="space-y-6 lg:col-span-2">
              {weeklyLogs.length > 0 ? (
                <>
                  <div className="glass-card p-6">
                    <h3 className="mb-4 font-display text-sm font-semibold text-foreground">Study Hours & Mock Scores</h3>
                    <div className="h-56">
                      <ResponsiveContainer>
                        <LineChart data={weeklyLogs}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,30%,18%)" />
                          <XAxis dataKey="week" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                          <YAxis tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                          <Tooltip contentStyle={chartStyle} />
                          <Line type="monotone" dataKey="studyHours" stroke="hsl(174,72%,56%)" name="Study Hours" strokeWidth={2} dot={{ r: 4 }} />
                          <Line type="monotone" dataKey="mockTestScore" stroke="hsl(262,83%,68%)" name="Mock Score %" strokeWidth={2} dot={{ r: 4 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="glass-card p-6">
                    <h3 className="mb-4 font-display text-sm font-semibold text-foreground">Practice Sessions & Effort</h3>
                    <div className="h-48">
                      <ResponsiveContainer>
                        <BarChart data={weeklyLogs}>
                          <CartesianGrid strokeDasharray="3 3" stroke="hsl(222,30%,18%)" />
                          <XAxis dataKey="week" tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                          <YAxis tick={{ fill: 'hsl(215,20%,55%)', fontSize: 11 }} />
                          <Tooltip contentStyle={chartStyle} />
                          <Bar dataKey="practiceSessions" fill="hsl(38,92%,60%)" name="Practice" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="effort" fill="hsl(150,60%,50%)" name="Effort" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </>
              ) : (
                <div className="glass-card flex h-64 items-center justify-center p-6">
                  <div className="text-center">
                    <TrendingUp className="mx-auto mb-3 h-12 w-12 text-muted-foreground/30" />
                    <p className="text-muted-foreground">Add your first weekly log to see charts</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
