import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "@/context/AppContext";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Assessment from "./pages/Assessment";
import Dashboard from "./pages/Dashboard";
import AcademicMarks from "./pages/AcademicMarks";
import ExpertBooking from "./pages/ExpertBooking";
import Chatbot from "./pages/Chatbot";
import CareerSelection from "./pages/CareerSelection";
import SkillGap from "./pages/SkillGap";
import WeeklyProgress from "./pages/WeeklyProgress";
import PredictiveAnalytics from "./pages/PredictiveAnalytics";
import FutureSimulation from "./pages/FutureSimulation";
import WhatIfSimulator from "./pages/WhatIfSimulator";
import CourseRecommendation from "./pages/CourseRecommendation";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AppProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/academic-marks" element={<AcademicMarks />} />
            <Route path="/expert-booking" element={<ExpertBooking />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/career-selection" element={<CareerSelection />} />
            <Route path="/skill-gap" element={<SkillGap />} />
            <Route path="/weekly-progress" element={<WeeklyProgress />} />
            <Route path="/predictive-analytics" element={<PredictiveAnalytics />} />
            <Route path="/future-simulation" element={<FutureSimulation />} />
            <Route path="/what-if" element={<WhatIfSimulator />} />
            <Route path="/course-recommendation" element={<CourseRecommendation />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
