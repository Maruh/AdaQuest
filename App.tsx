import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ToastProvider } from './context/ToastContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { Courses } from './pages/Courses';
import { LessonView } from './pages/Lesson';
import { Leaderboard } from './pages/Leaderboard';
import { CreatorDashboard } from './pages/CreatorDashboard';
import { CreatorStudio } from './pages/CreatorStudio';
import { CourseEditor } from './pages/CourseEditor';

// Route Guard Component
const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactElement, allowedRoles?: string[] }) => {
  const { user, isLoading } = useApp();

  if (isLoading) return <div className="min-h-screen bg-[#0f172a] flex items-center justify-center text-white">Loading...</div>;

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

function AppContent() {
    return (
        <div className="min-h-screen bg-[#020617] text-slate-50 font-sans selection:bg-ada-500 selection:text-white flex flex-col">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/auth" element={<Auth />} />
              
              {/* Student Routes */}
              <Route path="/dashboard" element={
                  <ProtectedRoute>
                      <Dashboard />
                  </ProtectedRoute>
              } />
              <Route path="/courses" element={
                  <ProtectedRoute>
                      <Courses />
                  </ProtectedRoute>
              } />
              <Route path="/course/:courseId" element={
                  <ProtectedRoute>
                      <LessonView />
                  </ProtectedRoute>
              } />
              <Route path="/leaderboard" element={
                  <ProtectedRoute>
                      <Leaderboard />
                  </ProtectedRoute>
              } />

              {/* Creator Routes */}
              <Route path="/creator/dashboard" element={
                  <ProtectedRoute allowedRoles={['Creator']}>
                      <CreatorDashboard />
                  </ProtectedRoute>
              } />
               <Route path="/creator/studio" element={
                  <ProtectedRoute allowedRoles={['Creator']}>
                      <CreatorStudio />
                  </ProtectedRoute>
              } />
               <Route path="/creator/course/new" element={
                  <ProtectedRoute allowedRoles={['Creator']}>
                      <CourseEditor />
                  </ProtectedRoute>
              } />
              <Route path="/creator/course/:courseId/edit" element={
                  <ProtectedRoute allowedRoles={['Creator']}>
                      <CourseEditor />
                  </ProtectedRoute>
              } />
            </Routes>
          </div>
          <Footer />
        </div>
    );
}

function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <HashRouter>
          <AppContent />
        </HashRouter>
      </AppProvider>
    </ToastProvider>
  );
}

export default App;