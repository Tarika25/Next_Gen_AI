import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AcademicGroup, Career, AssessmentScores, CareerPrediction, UserProfile, RIASECResult } from '@/lib/career-data';

export interface ExpertBooking {
  id: string;
  expertType: string;
  date: string;
  timeSlot: string;
  meetLink: string;
  status: 'pending' | 'confirmed';
}

export interface WeeklyLog {
  id: string;
  week: string;
  studyHours: number;
  practiceSessions: number;
  mockTestScore: number;
  effort: number;
  date: string;
}

interface AppState {
  user: UserProfile | null;
  isLoggedIn: boolean;
  assessmentCompleted: boolean;
  assessmentScores: AssessmentScores | null;
  riasecResult: RIASECResult | null;
  predictions: CareerPrediction[] | null;
  selectedCareer: Career | null;
  confirmedCareer: Career | null;
  academicMarks: Record<string, number> | null;
  bookings: ExpertBooking[];
  weeklyLogs: WeeklyLog[];
  chatMessages: { role: 'user' | 'assistant'; content: string }[];
  login: (user: UserProfile) => void;
  logout: () => void;
  setAssessmentResults: (scores: AssessmentScores, predictions: CareerPrediction[], riasecScores?: { R: number; I: number; A: number; S: number; E: number; C: number }, topType?: string) => void;
  selectCareer: (career: Career) => void;
  confirmCareer: (career: Career) => void;
  setAcademicMarks: (marks: Record<string, number>) => void;
  addBooking: (booking: ExpertBooking) => void;
  addWeeklyLog: (log: WeeklyLog) => void;
  addChatMessage: (msg: { role: 'user' | 'assistant'; content: string }) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [assessmentScores, setAssessmentScores] = useState<AssessmentScores | null>(null);
  const [riasecResult, setRiasecResult] = useState<RIASECResult | null>(null);
  const [predictions, setPredictions] = useState<CareerPrediction[] | null>(null);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const [confirmedCareer, setConfirmedCareer] = useState<Career | null>(null);
  const [academicMarks, setAcademicMarksState] = useState<Record<string, number> | null>(null);
  const [bookings, setBookings] = useState<ExpertBooking[]>([]);
  const [weeklyLogs, setWeeklyLogs] = useState<WeeklyLog[]>([]);
  const [chatMessages, setChatMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);

  const login = (u: UserProfile) => setUser(u);
  const logout = () => {
    setUser(null);
    setAssessmentScores(null);
    setRiasecResult(null);
    setPredictions(null);
    setSelectedCareer(null);
    setConfirmedCareer(null);
    setAcademicMarksState(null);
    setBookings([]);
    setWeeklyLogs([]);
    setChatMessages([]);
  };

  const setAssessmentResults = (scores: AssessmentScores, preds: CareerPrediction[], riasecScores?: { R: number; I: number; A: number; S: number; E: number; C: number }, topType?: string) => {
    setAssessmentScores(scores);
    setPredictions(preds);
    if (riasecScores && topType) {
      setRiasecResult({ ...riasecScores, top_type: topType });
    }
  };

  const selectCareer = (career: Career) => setSelectedCareer(career);
  const confirmCareer = (career: Career) => setConfirmedCareer(career);
  const setAcademicMarks = (marks: Record<string, number>) => setAcademicMarksState(marks);
  const addBooking = (booking: ExpertBooking) => setBookings(prev => [...prev, booking]);
  const addWeeklyLog = (log: WeeklyLog) => setWeeklyLogs(prev => [...prev, log]);
  const addChatMessage = (msg: { role: 'user' | 'assistant'; content: string }) => setChatMessages(prev => [...prev, msg]);

  return (
    <AppContext.Provider value={{
      user,
      isLoggedIn: !!user,
      assessmentCompleted: !!assessmentScores,
      assessmentScores,
      riasecResult,
      predictions,
      selectedCareer,
      confirmedCareer,
      academicMarks,
      bookings,
      weeklyLogs,
      chatMessages,
      login,
      logout,
      setAssessmentResults,
      selectCareer,
      confirmCareer,
      setAcademicMarks,
      addBooking,
      addWeeklyLog,
      addChatMessage,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
