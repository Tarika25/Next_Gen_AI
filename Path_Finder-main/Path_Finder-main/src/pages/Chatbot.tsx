import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import DashboardLayout from '@/components/DashboardLayout';

const CAREER_KNOWLEDGE: Record<string, string> = {
  doctor: "To become a Doctor, you need to complete MBBS (5.5 years), followed by MD/MS specialization. Key exams: NEET-UG for admission. Essential skills: Biology, Chemistry, empathy, analytical thinking. Average starting salary: ₹6-12 LPA.",
  engineering: "Engineering careers require a B.Tech/B.E. degree (4 years). Key exams: JEE Main, JEE Advanced, state CETs. Core skills: Mathematics, Physics, logical reasoning, problem-solving. Starting salary: ₹4-15 LPA depending on specialization.",
  lawyer: "To become a Lawyer, pursue a 5-year integrated BA LLB or 3-year LLB after graduation. Key exam: CLAT, AILET, LSAT. Skills needed: Communication, analytical reasoning, debate, research. Starting salary: ₹3-8 LPA.",
  liberal: "Liberal Arts careers span writing, design, journalism, social work, and more. Degrees: BA in various disciplines. Skills: Creativity, communication, critical thinking. Careers include content creation, UX design, counseling. Salary varies widely: ₹3-12 LPA.",
  skills: "Key skills for any career: 1) Critical thinking 2) Communication 3) Problem-solving 4) Time management 5) Adaptability. Focus on building both domain-specific and soft skills through projects and internships.",
  exam: "Major entrance exams by career: Engineering (JEE, BITSAT), Medical (NEET), Law (CLAT, AILET), Design (NID, NIFT), Management (CAT). Start preparation at least 1-2 years before the exam.",
  study: "Effective study strategies: 1) Use spaced repetition 2) Practice with mock tests 3) Maintain a study schedule 4) Focus on weak areas 5) Take regular breaks 6) Join study groups for discussion.",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, value] of Object.entries(CAREER_KNOWLEDGE)) {
    if (lower.includes(key)) return value;
  }
  if (lower.includes('hello') || lower.includes('hi')) return "Hello! I'm your AI Career Guide. Ask me about careers like Engineering, Doctor, Lawyer, or Liberal Arts. I can also help with exam prep, study strategies, and skill development!";
  if (lower.includes('thank')) return "You're welcome! Feel free to ask more career-related questions anytime. 🎯";
  return "Great question! I can help with career guidance for Engineering, Doctor, Lawyer, and Liberal Arts paths. Try asking about specific careers, entrance exams, required skills, or study strategies. For example: 'How to become a doctor?' or 'What skills do I need for engineering?'";
}

export default function Chatbot() {
  const navigate = useNavigate();
  const { user, chatMessages, addChatMessage } = useApp();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [chatMessages]);

  if (!user) { navigate('/register'); return null; }

  const handleSend = () => {
    if (!input.trim()) return;
    addChatMessage({ role: 'user', content: input });
    setInput('');
    setIsTyping(true);
    setTimeout(() => {
      addChatMessage({ role: 'assistant', content: getResponse(input) });
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  return (
    <DashboardLayout>
      <div className="flex h-[calc(100vh-4rem)] flex-col md:h-screen">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border/50 px-6 py-4">
          <MessageSquare className="h-6 w-6 text-primary" />
          <div>
            <h1 className="font-display text-lg font-bold text-foreground">AI Career Chatbot</h1>
            <p className="text-xs text-muted-foreground">Ask about careers, exams, skills & more</p>
          </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-auto px-4 py-6 sm:px-6">
          {chatMessages.length === 0 && (
            <div className="mx-auto max-w-md text-center">
              <Bot className="mx-auto mb-4 h-16 w-16 text-primary/40" />
              <p className="mb-4 text-lg font-medium text-foreground">How can I help you today?</p>
              <div className="grid gap-2">
                {['How to become a doctor?', 'What skills are needed for engineering?', 'Which exams are needed for law?', 'Study strategies for entrance exams'].map(q => (
                  <button
                    key={q}
                    onClick={() => { setInput(q); }}
                    className="glass-card p-3 text-left text-sm text-muted-foreground transition-all hover:border-primary/50 hover:text-foreground"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {chatMessages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}
            >
              {msg.role === 'assistant' && (
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary/20">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
              )}
              <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm ${
                msg.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'glass-card text-foreground'
              }`}>
                {msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-secondary">
                  <User className="h-4 w-4 text-muted-foreground" />
                </div>
              )}
            </motion.div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                <Bot className="h-4 w-4 text-primary" />
              </div>
              <div className="glass-card px-4 py-3 text-sm text-muted-foreground">
                <span className="animate-pulse">Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border/50 bg-card/80 px-4 py-4 backdrop-blur-xl sm:px-6">
          <form onSubmit={e => { e.preventDefault(); handleSend(); }} className="flex gap-2">
            <Input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about careers, exams, skills..."
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={!input.trim() || isTyping}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}
