import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, Target, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ParticleBackground from '@/components/ParticleBackground';

const features = [
  { icon: Brain, title: 'AI Career Prediction', desc: 'ML-powered career matching based on cognitive assessment' },
  { icon: Target, title: 'Skill Gap Analysis', desc: 'Compare your skills against ideal career profiles' },
  { icon: TrendingUp, title: 'Progress Analytics', desc: 'Track preparation and predict exam success' },
  { icon: Sparkles, title: 'Future Simulation', desc: 'Visualize your career trajectory with AI' },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticleBackground />
      <div className="grid-bg fixed inset-0 z-0" />

      <div className="relative z-10">
        {/* Nav */}
        <nav className="flex items-center justify-between px-6 py-4 md:px-12">
          <div className="flex items-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            <span className="font-display text-xl font-bold text-foreground">CareerAI</span>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate('/login')}>Sign In</Button>
            <Button onClick={() => navigate('/register')}>Get Started</Button>
          </div>
        </nav>

        {/* Hero */}
        <section className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/50 bg-secondary/50 px-4 py-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              AI-Powered Career Intelligence
            </div>
            <h1 className="mb-6 max-w-4xl font-display text-5xl font-bold leading-tight md:text-7xl">
              <span className="text-foreground">Discover Your </span>
              <span className="gradient-text">Perfect Career</span>
              <span className="text-foreground"> Path</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
              Predictive analytics, cognitive assessment, skill gap analysis, and future career simulation — all powered by AI to guide your journey.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" className="gap-2 px-8 text-base" onClick={() => navigate('/register')}>
                Start Your Assessment <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="px-8 text-base" onClick={() => navigate('/login')}>
                Sign In
              </Button>
            </div>
          </motion.div>
        </section>

        {/* Features */}
        <section className="px-6 pb-20 md:px-12">
          <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                className="glass-card glow-border p-6"
              >
                <f.icon className="mb-4 h-10 w-10 text-primary" />
                <h3 className="mb-2 font-display text-lg font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
