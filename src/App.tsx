/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';

// Lazy load pages for better performance
const ExecutiveSummary = lazy(() => import('./pages/ExecutiveSummary'));
const ProjectStatus = lazy(() => import('./pages/ProjectStatus'));
const ProjectCard = lazy(() => import('./pages/ProjectCard'));
const ConsultantEvaluation = lazy(() => import('./pages/ConsultantEvaluation'));
const Governance = lazy(() => import('./pages/Governance'));
const DecisionCenter = lazy(() => import('./pages/DecisionCenter'));

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout>
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-[60vh]">
            <div className="w-12 h-12 border-4 border-brand-medium/20 border-t-brand-dark rounded-full animate-spin"></div>
          </div>
        }>
          <Routes>
            <Route path="/" element={<ExecutiveSummary />} />
            <Route path="/status" element={<ProjectStatus />} />
            <Route path="/card" element={<ProjectCard />} />
            <Route path="/evaluation" element={<ConsultantEvaluation />} />
            <Route path="/governance" element={<Governance />} />
            <Route path="/decision" element={<DecisionCenter />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </Router>
  );
}
