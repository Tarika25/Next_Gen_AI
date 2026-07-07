import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckSquare, Shield, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import DashboardLayout from '@/components/DashboardLayout';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function CareerSelection() {
  const navigate = useNavigate();
  const { user, predictions, assessmentCompleted, confirmedCareer, confirmCareer, selectedCareer, selectCareer } = useApp();

  if (!user || !assessmentCompleted) { navigate(user ? '/assessment' : '/register'); return null; }

  const handleConfirm = () => {
    if (!selectedCareer) { toast.error('Please select a career first'); return; }
    confirmCareer(selectedCareer);
    toast.success(`Career confirmed: ${selectedCareer}`);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <CheckSquare className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">Confirm Career Path</h1>
              <p className="text-sm text-muted-foreground">Lock your career choice based on AI prediction</p>
            </div>
          </div>

          {confirmedCareer ? (
            <div className="glass-card glow-border p-8 text-center">
              <Shield className="mx-auto mb-4 h-16 w-16 text-success" />
              <h2 className="mb-2 font-display text-2xl font-bold text-foreground">Career Confirmed</h2>
              <p className="mb-4 text-4xl font-bold text-primary">{confirmedCareer}</p>
              <p className="text-sm text-muted-foreground">Your progress tracking and simulation are now calibrated for this career path.</p>
              <Button className="mt-6" onClick={() => navigate('/dashboard')}>Return to Dashboard</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {predictions!.map((p, i) => (
                <motion.button
                  key={p.career}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => selectCareer(p.career)}
                  className={cn(
                    'glass-card flex w-full items-center justify-between p-5 text-left transition-all',
                    selectedCareer === p.career ? 'border-primary/50 bg-primary/10 glow-border' : 'hover:bg-secondary/50'
                  )}
                >
                  <div>
                    <p className="font-display text-lg font-semibold text-foreground">{p.career}</p>
                    <p className="text-sm text-muted-foreground">AI Confidence: {p.probability}%</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-24 overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-primary" style={{ width: `${p.probability}%` }} />
                    </div>
                    <TrendingUp className={cn('h-5 w-5', i === 0 ? 'text-primary' : 'text-muted-foreground')} />
                  </div>
                </motion.button>
              ))}

              <Button className="mt-4 w-full gap-2" size="lg" onClick={handleConfirm} disabled={!selectedCareer}>
                <CheckSquare className="h-4 w-4" /> Confirm Career Choice
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
