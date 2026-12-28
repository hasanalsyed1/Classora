import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PlaceholderPage from './pages/PlaceholderPage';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('classora-theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('classora-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/features"
              element={
                <PlaceholderPage
                  title="Features"
                  description="Detailed breakdown of every Classora module will be added next."
                  phase="Phase 2"
                />
              }
            />
            <Route
              path="/pricing"
              element={
                <PlaceholderPage
                  title="Pricing"
                  description="Full plan comparison table and configurable QAR tiers."
                  phase="Phase 5"
                />
              }
            />
            <Route
              path="/about"
              element={
                <PlaceholderPage
                  title="About Classora"
                  description="Mission, design principles, and student privacy commitments."
                  phase="Phase 2"
                />
              }
            />
            <Route
              path="/faq"
              element={
                <PlaceholderPage
                  title="Frequently Asked Questions"
                  description="Extended help center and platform answers."
                  phase="Phase 2"
                />
              }
            />
            <Route
              path="/contact"
              element={
                <PlaceholderPage
                  title="Contact"
                  description="Support and feedback form connected to the backend API."
                  phase="Phase 4"
                />
              }
            />
            <Route
              path="/login"
              element={
                <PlaceholderPage
                  title="Log in"
                  description="Secure student authentication will be connected with PostgreSQL in Phase 4."
                  phase="Phase 4"
                />
              }
            />
            <Route
              path="/signup"
              element={
                <PlaceholderPage
                  title="Create your account"
                  description="Student registration and onboarding flow."
                  phase="Phase 4"
                />
              }
            />
            <Route
              path="/app/*"
              element={
                <PlaceholderPage
                  title="Student Workspace"
                  description="Dashboard, responsive sidebar, planner, and assignment manager arrive in Phase 2."
                  phase="Phase 2"
                />
              }
            />
            <Route
              path="*"
              element={
                <PlaceholderPage
                  title="Page not found"
                  description="The page you requested does not exist."
                  phase="Navigation"
                />
              }
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
