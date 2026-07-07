import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, Save, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { SUBJECTS_BY_GROUP } from '@/lib/career-data';
import DashboardLayout from '@/components/DashboardLayout';
import { toast } from 'sonner';

export default function AcademicMarks() {
  const navigate = useNavigate();
  const { user, academicMarks, setAcademicMarks } = useApp();
  const [marks, setMarks] = useState<Record<string, number>>(academicMarks || {});

  if (!user) { navigate('/register'); return null; }

  const subjects = SUBJECTS_BY_GROUP[user.academicGroup] || [];

  const handleSave = () => {
    const allFilled = subjects.every(s => marks[s] !== undefined && marks[s] >= 0 && marks[s] <= 100);
    if (!allFilled) { toast.error('Please enter valid marks (0-100) for all subjects'); return; }
    setAcademicMarks(marks);
    toast.success('Academic marks saved successfully!');
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-primary" />
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground">12th Grade Marks</h1>
              <p className="text-sm text-muted-foreground">Enter your marks to refine career predictions</p>
            </div>
          </div>

          <div className="glass-card glow-border p-6">
            <p className="mb-4 text-sm text-muted-foreground">
              Academic Group: <span className="font-semibold text-foreground">{user.academicGroup}</span>
            </p>
            <div className="space-y-4">
              {subjects.map(subject => (
                <div key={subject} className="flex items-center gap-4">
                  <label className="w-40 text-sm font-medium text-foreground">{subject}</label>
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    placeholder="0-100"
                    value={marks[subject] ?? ''}
                    onChange={e => setMarks(prev => ({ ...prev, [subject]: Number(e.target.value) }))}
                    className="max-w-[120px]"
                  />
                  {marks[subject] !== undefined && marks[subject] >= 0 && marks[subject] <= 100 && (
                    <CheckCircle className="h-4 w-4 text-success" />
                  )}
                </div>
              ))}
            </div>

            <Button className="mt-6 gap-2" onClick={handleSave}>
              <Save className="h-4 w-4" /> Save Marks
            </Button>

            {academicMarks && (
              <div className="mt-6 rounded-lg border border-success/30 bg-success/10 p-4">
                <p className="text-sm font-medium text-success">✓ Marks saved — your predictions have been refined.</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
