import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import useCompanyStore from './store/useCompanyStore';
import LandingPage from './pages/LandingPage/LandingPage';
import AuthPage from './pages/AuthPage';
import CompanySelector from './pages/CompanySelector';
import MainDashboard from './pages/MainDashboard';
import LoadingScreen from './Components/LoadingScreen';

const App = () => {
  const { gestor, setGestor, currentCompany, setCompany, clearAll } = useCompanyStore();
  const [isLoading, setIsLoading] = useState(true);

  // Recupera sessão do localStorage ao abrir o app
  useEffect(() => {
    try {
      const savedGestor = localStorage.getItem('gestor');
      const savedCompany = localStorage.getItem('currentCompany');
      if (savedGestor) setGestor(JSON.parse(savedGestor));
      if (savedCompany) setCompany(JSON.parse(savedCompany));
    } catch (e) {
      localStorage.clear();
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (gestorData) => {
    localStorage.setItem('gestor', JSON.stringify(gestorData));
    setGestor(gestorData);
  };

  const handleLogout = () => {
    localStorage.removeItem('gestor');
    localStorage.removeItem('currentCompany');
    clearAll();
  };

  const isAuthenticated = !!gestor;

  if (isLoading) return <LoadingScreen companyName="PoinTr" />;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route
          path="/login"
          element={!isAuthenticated
            ? <AuthPage onLogin={handleLogin} />
            : <Navigate to="/select-company" replace />}
        />

        <Route
          path="/select-company"
          element={isAuthenticated
            ? <CompanySelector onLogout={handleLogout} />
            : <Navigate to="/login" replace />}
        />

        <Route
          path="/dashboard/*"
          element={isAuthenticated && currentCompany
            ? <MainDashboard onLogout={handleLogout} />
            : <Navigate to="/login" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;