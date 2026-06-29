import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuth } from './hooks/useAuth';

// Pages
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ArticleGeneratorPage from './pages/ArticleGeneratorPage';
import LearningRoadmapPage from './pages/LearningRoadmapPage';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="min-h-screen bg-obsidian-dark flex items-center justify-center text-white">Loading...</div>;
  if (!user) return <Navigate to="/auth" />;

  return children;
};

function App() {
  const { loading } = useAuth();

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#121929',
            color: '#F0F4FF',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: '12px',
          },
        }}
      />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/article" element={<ProtectedRoute><ArticleGeneratorPage /></ProtectedRoute>} />
        <Route path="/roadmap" element={<ProtectedRoute><LearningRoadmapPage /></ProtectedRoute>} />
      </Routes>
    </>
  );
}

export default App;
