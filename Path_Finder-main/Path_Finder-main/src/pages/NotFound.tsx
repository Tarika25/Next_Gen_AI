import { useNavigate } from 'react-router-dom';
import { Brain, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <Brain className="mb-4 h-16 w-16 text-primary animate-pulse-glow" />
      <h1 className="mb-2 font-display text-6xl font-bold text-foreground">404</h1>
      <p className="mb-6 text-muted-foreground">Page not found</p>
      <Button onClick={() => navigate('/')} className="gap-2">
        <Home className="h-4 w-4" /> Back to Home
      </Button>
    </div>
  );
};

export default NotFound;
