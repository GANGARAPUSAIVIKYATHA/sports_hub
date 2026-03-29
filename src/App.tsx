import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/contexts/AuthContext";
import { DataProvider } from "@/contexts/DataContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Index from "./pages/Index.tsx";
import Login from "./pages/Login.tsx";
import Signup from "./pages/Signup.tsx";
import Sports from "./pages/Sports.tsx";
import AdminPanel from "./pages/AdminPanel.tsx";
import CoachPanel from "./pages/CoachPanel.tsx";
import PlayerDashboard from "./pages/PlayerDashboard.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const heroBg = '/src/assets/hero-bg.jpg';

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <div className="min-h-screen relative flex flex-col">
              <div 
                className="fixed inset-0 bg-cover bg-center -z-20" 
                style={{ backgroundImage: `url(${heroBg})` }} 
              />
              <div className="fixed inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background/90 -z-10" />
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/sports" element={<Sports />} />
                <Route path="/admin" element={
                  <ProtectedRoute allowedRoles={['admin']}>
                    <AdminPanel />
                  </ProtectedRoute>
                } />
                <Route path="/coach" element={
                  <ProtectedRoute allowedRoles={['admin', 'coach']}>
                    <CoachPanel />
                  </ProtectedRoute>
                } />
                <Route path="/player" element={
                  <ProtectedRoute allowedRoles={['admin', 'coach', 'player']}>
                    <PlayerDashboard />
                  </ProtectedRoute>
                } />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
