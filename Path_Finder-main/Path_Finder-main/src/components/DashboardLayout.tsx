import { useNavigate, useLocation } from 'react-router-dom';
import { Brain, LayoutDashboard, GraduationCap, Users, MessageSquare, CheckSquare, BarChart3, TrendingUp, Sparkles, FlaskConical, LogOut, Target, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import ParticleBackground from '@/components/ParticleBackground';
import { cn } from '@/lib/utils';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/academic-marks', label: 'Academic Marks', icon: GraduationCap },
  { path: '/expert-booking', label: 'Expert Meeting', icon: Users },
  { path: '/chatbot', label: 'AI Chatbot', icon: MessageSquare },
  { path: '/career-selection', label: 'Career Selection', icon: CheckSquare },
  { path: '/skill-gap', label: 'Skill Gap', icon: Target },
  { path: '/weekly-progress', label: 'Weekly Progress', icon: BarChart3 },
  { path: '/predictive-analytics', label: 'Predictive Analytics', icon: TrendingUp },
  { path: '/future-simulation', label: 'Future Simulation', icon: Sparkles },
  { path: '/what-if', label: 'What-If Simulator', icon: FlaskConical },
  { path: '/course-recommendation', label: 'Courses', icon: BookOpen },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useApp();

  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      <div className="grid-bg fixed inset-0 z-0" />

      <div className="relative z-10 flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-shrink-0 border-r border-border/50 bg-card/80 backdrop-blur-xl md:block">
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-2 border-b border-border/50 px-5 py-4">
              <Brain className="h-7 w-7 text-primary" />
              <span className="font-display text-lg font-bold text-foreground">CareerAI</span>
            </div>

            <nav className="flex-1 space-y-1 px-3 py-4">
              {navItems.map(item => (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    location.pathname === item.path
                      ? 'bg-primary/10 text-primary'
                      : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="border-t border-border/50 p-4">
              <p className="mb-2 truncate text-sm text-muted-foreground">{user?.name}</p>
              <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => { logout(); navigate('/'); }}>
                <LogOut className="mr-2 h-4 w-4" /> Logout
              </Button>
            </div>
          </div>
        </aside>

        {/* Mobile nav */}
        <div className="fixed bottom-0 left-0 right-0 z-50 flex gap-1 overflow-x-auto border-t border-border/50 bg-card/95 px-2 py-2 backdrop-blur-xl md:hidden">
          {navItems.slice(0, 6).map(item => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                'flex min-w-[60px] flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[10px]',
                location.pathname === item.path ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label.split(' ')[0]}
            </button>
          ))}
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-auto pb-20 md:pb-0">
          {children}
        </main>
      </div>
    </div>
  );
}
