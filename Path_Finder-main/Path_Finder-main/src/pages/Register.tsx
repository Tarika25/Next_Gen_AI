import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/context/AppContext';
import { ACADEMIC_GROUPS, CAREER_ELIGIBILITY, AcademicGroup, Career } from '@/lib/career-data';
import ParticleBackground from '@/components/ParticleBackground';
import { toast } from 'sonner';

export default function Register() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    academicGroup: '' as AcademicGroup | '',
    interestedCareer: '' as Career | '',
  });

  const eligibleCareers = form.academicGroup ? CAREER_ELIGIBILITY[form.academicGroup] : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password || !form.academicGroup || !form.interestedCareer) {
      toast.error('Please fill in all fields');
      return;
    }
    login({
      name: form.name,
      email: form.email,
      academicGroup: form.academicGroup as AcademicGroup,
      interestedCareer: form.interestedCareer as Career,
    });
    toast.success('Account created successfully!');
    navigate('/assessment');
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center px-4">
      <ParticleBackground />
      <div className="grid-bg fixed inset-0 z-0" />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card glow-border relative z-10 w-full max-w-md p-8"
      >
        <div className="mb-8 text-center">
          <Link to="/" className="mb-4 inline-flex items-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            <span className="font-display text-xl font-bold text-foreground">CareerAI</span>
          </Link>
          <h2 className="mt-4 font-display text-2xl font-bold text-foreground">Create Account</h2>
          <p className="mt-1 text-sm text-muted-foreground">Begin your career discovery journey</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="John Doe" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="john@example.com" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input id="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="••••••••" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          <div>
            <Label>Academic Group</Label>
            <Select value={form.academicGroup} onValueChange={(v: AcademicGroup) => setForm(f => ({ ...f, academicGroup: v, interestedCareer: '' }))}>
              <SelectTrigger><SelectValue placeholder="Select group" /></SelectTrigger>
              <SelectContent>
                {ACADEMIC_GROUPS.map(g => (
                  <SelectItem key={g.value} value={g.value}>{g.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Interested Career</Label>
            <Select value={form.interestedCareer} onValueChange={(v: Career) => setForm(f => ({ ...f, interestedCareer: v }))} disabled={!form.academicGroup}>
              <SelectTrigger><SelectValue placeholder={form.academicGroup ? 'Select career' : 'Select group first'} /></SelectTrigger>
              <SelectContent>
                {eligibleCareers.map(c => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {form.academicGroup && (
              <p className="mt-1 text-xs text-muted-foreground">
                {eligibleCareers.length} career paths available for your group
              </p>
            )}
          </div>
          <Button type="submit" className="w-full" size="lg">Create Account</Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link to="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}
